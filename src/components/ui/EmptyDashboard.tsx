'use client';

import React from 'react';
import { GlyphButton } from '@/components/glyph';

interface EmptyDashboardProps {
  onNew: () => void;
  /** §7 do plano: "Importar Pasta" fica presente e responde "Em breve". */
  onSoon: (label: string) => void;
}

// Empty state editorial com os 2 CTAs da §5: "+ Novo Projeto" (primário, e é
// dele o único accent da tela) e "Importar Pasta" (ghost, sem backend ainda).
export default function EmptyDashboard({ onNew, onSoon }: EmptyDashboardProps) {
  return (
    <div
      data-testid="empty-dashboard"
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 18,
        padding: 40,
        textAlign: 'center',
      }}
    >
      <div
        style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 800,
          fontSize: 36,
          color: 'var(--text-secondary)',
          letterSpacing: '-0.04em',
          lineHeight: 1.05,
          fontStyle: 'italic',
          maxWidth: 480,
          fontVariationSettings: "'opsz' 144, 'SOFT' 80, 'WONK' 1",
        }}
      >
        Comece pelo silêncio.
        <br />
        A primeira cena vem depois.
      </div>
      <div
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 10,
          color: 'var(--text-muted)',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          maxWidth: 440,
        }}
      >
        Você ainda não criou nenhum projeto.
      </div>
      <div style={{ marginTop: 6, display: 'flex', alignItems: 'center', gap: 10 }}>
        <GlyphButton variant="primary" size="md" data-testid="empty-new" onClick={onNew}>
          + Novo Projeto
        </GlyphButton>
        <GlyphButton
          variant="ghost"
          size="md"
          data-testid="empty-import"
          onClick={() => onSoon('Importar pasta')}
        >
          Importar Pasta
        </GlyphButton>
      </div>
    </div>
  );
}
