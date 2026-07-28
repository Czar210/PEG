'use client';

import React from 'react';
import { APP_VERSION } from '@/version';

interface DashboardSidebarProps {
  onAbout: () => void;
}

const navItemBase: React.CSSProperties = {
  fontFamily: 'var(--font-mono)',
  fontSize: 11,
  padding: '7px 10px',
  border: 'none',
  cursor: 'pointer',
  textAlign: 'left',
  letterSpacing: '0.04em',
  background: 'transparent',
  transition: 'color 120ms var(--ease-editorial)',
};

// Rail de navegação do Dashboard. Só itens funcionais: "Importar" e
// "Configurações" entram quando as features existirem (backend Tauri / F8).
export default function DashboardSidebar({ onAbout }: DashboardSidebarProps) {
  return (
    <aside
      style={{
        width: 200,
        flexShrink: 0,
        borderRight: '1px solid var(--border)',
        display: 'flex',
        flexDirection: 'column',
        padding: '20px 16px',
      }}
    >
      <div
        style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 900,
          fontSize: 26,
          color: 'var(--text-primary)',
          letterSpacing: '-0.04em',
          fontVariationSettings: "'opsz' 144, 'SOFT' 30",
        }}
      >
        Gl<span style={{ color: 'var(--accent)' }}>y</span>ph
      </div>
      <div
        style={{
          marginTop: 4,
          fontFamily: 'var(--font-mono)',
          fontSize: 9,
          color: 'var(--text-muted)',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
        }}
      >
        by Mora
      </div>

      <nav style={{ marginTop: 32, display: 'flex', flexDirection: 'column', gap: 1 }}>
        {/* Item ativo sem accent: orçamento de amarelo da tela fica no CTA primário. */}
        <span
          aria-current="page"
          style={{
            ...navItemBase,
            cursor: 'default',
            background: 'var(--bg-surface)',
            borderLeft: '2px solid var(--border-strong)',
            borderRadius: '0 4px 4px 0',
            color: 'var(--text-primary)',
          }}
        >
          Projetos
        </span>
        <button
          onClick={onAbout}
          data-testid="nav-sobre"
          style={{
            ...navItemBase,
            borderLeft: '2px solid transparent',
            borderRadius: 4,
            color: 'var(--text-secondary)',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--text-primary)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-secondary)'; }}
        >
          Sobre
        </button>
      </nav>

      <div style={{ flex: 1 }} />
      <div
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 9,
          color: 'var(--text-muted)',
          letterSpacing: '0.10em',
          textTransform: 'uppercase',
          display: 'flex',
          flexDirection: 'column',
          gap: 4,
        }}
      >
        <div>v{APP_VERSION} · Core</div>
        <div style={{ opacity: 0.7 }}>Obsidian em breve</div>
      </div>
    </aside>
  );
}
