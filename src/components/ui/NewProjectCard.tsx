'use client';

import React, { useState } from 'react';
import { IconPlus } from '@/components/glyph';

interface NewProjectCardProps {
  onClick: () => void;
}

export default function NewProjectCard({ onClick }: NewProjectCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      onClick={onClick}
      data-testid="new-project-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: 'transparent',
        border: `1px dashed ${hovered ? 'var(--accent)' : 'var(--border)'}`,
        borderRadius: 'var(--r-md)',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
        padding: 0,
        color: 'inherit',
        aspectRatio: '16 / 11.5',
        transition: 'border-color 120ms var(--ease-editorial)',
      }}
    >
      <div
        style={{
          width: 36,
          height: 36,
          borderRadius: '50%',
          background: hovered ? 'var(--accent-soft)' : 'var(--bg-surface)',
          color: hovered ? 'var(--accent)' : 'var(--text-secondary)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'all 120ms var(--ease-editorial)',
        }}
      >
        <IconPlus size={16} />
      </div>
      <div
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 10,
          color: 'var(--text-secondary)',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
        }}
      >
        Novo Projeto
      </div>
    </button>
  );
}
