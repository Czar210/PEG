'use client';

import React, { useState } from 'react';
import ModalShell from './ModalShell';
import { GlyphButton, GlyphInput, NumField } from '@/components/glyph';
import type { ProjectInit } from '@/store/projectStore';

interface NewProjectModalProps {
  onClose: () => void;
  onCreate: (name: string, init: ProjectInit) => void;
}

interface Preset {
  key: string;
  label: string;
  width: number | null; // null = custom
  height: number | null;
}

const PRESETS: Preset[] = [
  { key: '9:16',   label: '9:16', width: 1080, height: 1920 },
  { key: '16:9',   label: '16:9', width: 1920, height: 1080 },
  { key: '1:1',    label: '1:1',  width: 1080, height: 1080 },
  { key: 'custom', label: 'CSTM', width: null, height: null },
];

const FPS_OPTIONS = [24, 30, 60];

const groupLabel: React.CSSProperties = {
  fontFamily: 'var(--font-mono)',
  fontSize: 10,
  color: 'var(--text-secondary)',
  letterSpacing: '0.10em',
  textTransform: 'uppercase',
  display: 'block',
  marginBottom: 6,
};

// h264/yuv420p exige dimensões pares.
const toEven = (n: number) => Math.round(n / 2) * 2;

export default function NewProjectModal({ onClose, onCreate }: NewProjectModalProps) {
  const [name, setName]       = useState('');
  const [touched, setTouched] = useState(false);
  const [preset, setPreset]   = useState('16:9');
  const [customW, setCustomW] = useState(1920);
  const [customH, setCustomH] = useState(1080);
  const [fps, setFps]         = useState(30);

  const nameError = touched && !name.trim() ? 'O nome do projeto é obrigatório.' : undefined;
  const isValid   = !!name.trim();

  function resolvedSize(): { width: number; height: number } {
    const p = PRESETS.find((x) => x.key === preset)!;
    if (p.width && p.height) return { width: p.width, height: p.height };
    return { width: toEven(customW), height: toEven(customH) };
  }

  function submit() {
    setTouched(true);
    if (!isValid) return;
    onCreate(name.trim(), { ...resolvedSize(), fps });
  }

  return (
    <ModalShell
      title="Novo Projeto"
      subtitle="Configuração inicial"
      width={440}
      onClose={onClose}
      footer={
        <>
          <GlyphButton variant="ghost" size="sm" onClick={onClose}>
            Cancelar
          </GlyphButton>
          {/* Sem `disabled`: a §5 exige que submeter com nome vazio mostre o
              erro inline, e o TC_DSH_004 testa exatamente isso. Um botão
              desabilitado torna os dois inalcançáveis — e não diz ao usuário
              por que não dá para clicar. A guarda real está em submit(). */}
          <GlyphButton
            variant="primary"
            size="sm"
            data-testid="create-project"
            onClick={submit}
          >
            Criar Projeto
          </GlyphButton>
        </>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <GlyphInput
          label="Nome do projeto"
          placeholder="ex: Ensaio Verão 2026"
          value={name}
          autoFocus
          data-testid="project-name"
          onChange={(e) => setName(e.target.value)}
          onBlur={() => setTouched(true)}
          onKeyDown={(e) => { if (e.key === 'Enter') submit(); }}
          error={nameError}
        />

        <div>
          <label style={groupLabel}>Resolução base</label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 4 }}>
            {PRESETS.map((p) => {
              const active = p.key === preset;
              return (
                <button
                  key={p.key}
                  data-testid={`preset-${p.key}`}
                  onClick={() => setPreset(p.key)}
                  aria-pressed={active}
                  style={{
                    padding: '10px 6px',
                    background: active ? 'var(--bg-deep)' : 'var(--bg-surface)',
                    border: `1px solid ${active ? 'var(--accent)' : 'var(--border)'}`,
                    borderRadius: 'var(--r-sm)',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 4,
                    transition: 'all 120ms var(--ease-editorial)',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 11,
                      fontWeight: 600,
                      color: active ? 'var(--accent)' : 'var(--text-primary)',
                      letterSpacing: '0.04em',
                    }}
                  >
                    {p.label}
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 9,
                      color: 'var(--text-muted)',
                      letterSpacing: '0.04em',
                      fontVariantNumeric: 'tabular-nums',
                    }}
                  >
                    {p.width ? `${p.width}×${p.height}` : 'Custom'}
                  </span>
                </button>
              );
            })}
          </div>

          {preset === 'custom' && (
            <div
              style={{
                marginTop: 8,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                fontFamily: 'var(--font-mono)',
                fontSize: 10,
                color: 'var(--text-muted)',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
              }}
            >
              <span>Largura</span>
              <NumField
                label="Largura em pixels"
                value={customW}
                min={240}
                max={4096}
                onChange={setCustomW}
                width={64}
                unit="px"
              />
              <span>Altura</span>
              <NumField
                label="Altura em pixels"
                value={customH}
                min={240}
                max={4096}
                onChange={setCustomH}
                width={64}
                unit="px"
              />
            </div>
          )}
        </div>

        <div>
          <label style={groupLabel}>Frame Rate</label>
          <div style={{ display: 'flex', gap: 4 }}>
            {FPS_OPTIONS.map((f) => {
              const active = f === fps;
              return (
                <button
                  key={f}
                  data-testid={`fps-${f}`}
                  onClick={() => setFps(f)}
                  aria-pressed={active}
                  style={{
                    flex: 1,
                    padding: '8px 12px',
                    background: active ? 'var(--bg-deep)' : 'var(--bg-surface)',
                    border: `1px solid ${active ? 'var(--accent)' : 'var(--border)'}`,
                    color: active ? 'var(--accent)' : 'var(--text-secondary)',
                    borderRadius: 'var(--r-sm)',
                    cursor: 'pointer',
                    fontFamily: 'var(--font-mono)',
                    fontSize: 11,
                    letterSpacing: '0.04em',
                    fontVariantNumeric: 'tabular-nums',
                    transition: 'all 120ms var(--ease-editorial)',
                  }}
                >
                  {f} fps
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </ModalShell>
  );
}
