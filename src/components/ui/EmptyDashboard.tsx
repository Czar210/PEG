'use client';

import React from 'react';
import { GlyphButton } from '@/components/glyph';

interface EmptyDashboardProps {
  onNew: () => void;
}

// Empty state editorial. Um único CTA (o accent da tela vive aqui;
// "Importar Pasta" só entra quando o backend Tauri existir).
export default function EmptyDashboard({ onNew }: EmptyDashboardProps) {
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
      <div style={{ marginTop: 6 }}>
        <GlyphButton variant="primary" size="md" onClick={onNew}>
          + Novo Projeto
        </GlyphButton>
      </div>
    </div>
  );
}
