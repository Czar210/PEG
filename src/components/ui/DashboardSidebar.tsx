'use client';

import React from 'react';
import { APP_VERSION } from '@/version';

interface DashboardSidebarProps {
  onAbout: () => void;
  /** Chamado por itens cuja feature ainda não existe (§7 do plano da F2). */
  onSoon: (label: string) => void;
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
  borderLeft: '2px solid transparent',
  borderRadius: 4,
  color: 'var(--text-secondary)',
  transition: 'color 120ms var(--ease-editorial)',
};

function NavButton({
  label,
  testId,
  onClick,
  soon,
}: {
  label: string;
  testId: string;
  onClick: () => void;
  soon?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      data-testid={testId}
      // Não é `disabled`: o §7 decidiu que a feature fica presente e responde
      // "Em breve". Um botão disabled não recebe foco nem explica o porquê.
      aria-describedby={soon ? 'nav-soon-hint' : undefined}
      style={navItemBase}
      onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--text-primary)'; }}
      onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-secondary)'; }}
    >
      {label}
      {soon && (
        <span
          aria-hidden
          style={{
            marginLeft: 6,
            fontSize: 8,
            letterSpacing: '0.10em',
            color: 'var(--text-muted)',
            verticalAlign: 'middle',
          }}
        >
          ◦
        </span>
      )}
    </button>
  );
}

export default function DashboardSidebar({ onAbout, onSoon }: DashboardSidebarProps) {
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
        {/* Item ativo sem accent: o orçamento de amarelo da tela fica no CTA
            primário. A §3.1 pede accent aqui e a §5 proíbe dois amarelos na
            mesma tela — contradição da spec, pendente de decisão do Boss. */}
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
        <NavButton
          label="Importar"
          testId="nav-importar"
          soon
          onClick={() => onSoon('Importar pasta')}
        />
        <NavButton
          label="Configurações"
          testId="nav-configuracoes"
          soon
          onClick={() => onSoon('Configurações')}
        />
        <NavButton label="Sobre" testId="nav-sobre" onClick={onAbout} />
      </nav>

      <span id="nav-soon-hint" style={{ display: 'none' }}>
        Funcionalidade ainda não disponível nesta versão.
      </span>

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
