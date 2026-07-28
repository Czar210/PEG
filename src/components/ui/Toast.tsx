'use client';

import React, { useEffect } from 'react';

interface ToastProps {
  message: string;
  onDismiss: () => void;
  /** Milissegundos até sumir sozinho. */
  duration?: number;
}

/**
 * Aviso efêmero no rodapé. Existe para o §7 do plano da F2: features sem
 * backend ficam visualmente presentes e respondem "Em breve" em vez de
 * sumirem da UI.
 *
 * Sem provider e sem fila — o Dashboard controla por estado. Se F6/F7/F8
 * precisarem de empilhamento, aí sim vale um contexto.
 */
export default function Toast({ message, onDismiss, duration = 2400 }: ToastProps) {
  useEffect(() => {
    const t = setTimeout(onDismiss, duration);
    return () => clearTimeout(t);
  }, [message, duration, onDismiss]);

  return (
    <div
      role="status"
      aria-live="polite"
      data-testid="toast"
      style={{
        position: 'fixed',
        bottom: 28,
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 200,
        padding: '10px 16px',
        background: 'var(--bg-elevated)',
        border: '1px solid var(--border-strong)',
        borderRadius: 'var(--r-md)',
        boxShadow: '0 8px 24px -8px rgba(0,0,0,0.6)',
        fontFamily: 'var(--font-mono)',
        fontSize: 11,
        letterSpacing: '0.06em',
        textTransform: 'uppercase',
        color: 'var(--text-secondary)',
        pointerEvents: 'none',
      }}
    >
      {message}
    </div>
  );
}
