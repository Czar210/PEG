'use client';

import React, { useCallback, useRef, useState } from 'react';

interface NumFieldProps {
  value: number;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  decimals?: number;
  onChange: (value: number) => void;
  onCommit?: () => void;
  disabled?: boolean;
  width?: number | string;
  /** Nome acessível — obrigatório quando o rótulo visual não é adjacente. */
  label?: string;
}

export function NumField({
  value,
  min = -Infinity,
  max = Infinity,
  step = 1,
  unit,
  decimals = 0,
  onChange,
  onCommit,
  disabled,
  width = 60,
  label,
}: NumFieldProps) {
  const [editing, setEditing] = useState(false);
  const [focused, setFocused] = useState(false);
  const [draft, setDraft] = useState('');
  const dragRef = useRef<{ startY: number; startValue: number } | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  // Marca que houve edição por teclado, para disparar onCommit uma única vez
  // no blur em vez de a cada seta.
  const keyDirtyRef = useRef(false);

  const clamp = (v: number) => Math.min(max, Math.max(min, v));

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (editing) return;
    e.preventDefault();
    dragRef.current = { startY: e.clientY, startValue: value };

    const onMove = (me: MouseEvent) => {
      if (!dragRef.current) return;
      const delta = (dragRef.current.startY - me.clientY) * step;
      onChange(clamp(dragRef.current.startValue + delta));
    };

    const onUp = () => {
      dragRef.current = null;
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      onCommit?.();
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  }, [editing, value, step, min, max, onChange, onCommit]);

  const startEditing = () => {
    setDraft(value.toFixed(decimals));
    setEditing(true);
    setTimeout(() => inputRef.current?.select(), 0);
  };

  const endEditing = () => {
    setEditing(false);
    // Devolve o foco à caixa: sem isso o foco cai no body e o teclado se perde.
    setTimeout(() => boxRef.current?.focus(), 0);
  };

  const commit = () => {
    const parsed = parseFloat(draft);
    if (!isNaN(parsed)) onChange(clamp(parsed));
    endEditing();
    onCommit?.();
  };

  // Teclado: setas ajustam, PageUp/Down andam 10 passos, Home/End vão aos
  // limites (quando finitos), Enter/F2 abrem a edição textual.
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (disabled) return;
    const bump = (mult: number) => {
      e.preventDefault();
      keyDirtyRef.current = true;
      onChange(clamp(value + step * mult));
    };

    switch (e.key) {
      case 'ArrowUp':   bump(1);   break;
      case 'ArrowDown': bump(-1);  break;
      case 'PageUp':    bump(10);  break;
      case 'PageDown':  bump(-10); break;
      case 'Home':
        if (Number.isFinite(min)) { e.preventDefault(); keyDirtyRef.current = true; onChange(min); }
        break;
      case 'End':
        if (Number.isFinite(max)) { e.preventDefault(); keyDirtyRef.current = true; onChange(max); }
        break;
      case 'Enter':
      case 'F2':
        e.preventDefault();
        startEditing();
        break;
      default:
        break;
    }
  };

  const handleBlur = () => {
    setFocused(false);
    if (keyDirtyRef.current) {
      keyDirtyRef.current = false;
      onCommit?.();
    }
  };

  const display = `${value.toFixed(decimals)}${unit ?? ''}`;

  const containerStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width,
    height: '24px',
    background: 'var(--bg-surface)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--r-sm)',
    fontFamily: 'var(--font-mono)',
    fontSize: 'var(--fs-label)',
    color: 'var(--text-primary)',
    fontVariantNumeric: 'tabular-nums',
    cursor: disabled ? 'not-allowed' : 'ew-resize',
    userSelect: 'none',
    opacity: disabled ? 0.45 : 1,
    overflow: 'hidden',
  };

  if (editing) {
    return (
      <input
        ref={inputRef}
        value={draft}
        aria-label={label}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === 'Enter') commit();
          if (e.key === 'Escape') endEditing();
        }}
        style={{
          ...containerStyle,
          cursor: 'text',
          outline: '1px solid var(--accent)',
          padding: '0 4px',
          textAlign: 'center',
        }}
        autoFocus
      />
    );
  }

  return (
    <div
      ref={boxRef}
      role="spinbutton"
      tabIndex={disabled ? -1 : 0}
      aria-label={label}
      aria-valuenow={value}
      aria-valuemin={Number.isFinite(min) ? min : undefined}
      aria-valuemax={Number.isFinite(max) ? max : undefined}
      aria-valuetext={display}
      aria-disabled={disabled || undefined}
      style={{
        ...containerStyle,
        // Ring accent do §5 ("foco visível em todos os controles").
        outline: focused ? '2px solid var(--accent)' : 'none',
        outlineOffset: 1,
      }}
      onFocus={() => setFocused(true)}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
      onMouseDown={disabled ? undefined : handleMouseDown}
      onDoubleClick={disabled ? undefined : startEditing}
      title="Arraste ou use as setas · Enter para digitar"
    >
      {display}
    </div>
  );
}
