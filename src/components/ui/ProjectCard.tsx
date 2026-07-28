'use client';

import React, { useState } from 'react';
import type { Project, Scene } from '@/store/projectStore';
import { formatRelative, formatDuration } from '@/utils/format';
import { GlyphButton, IconCopy, IconTrash } from '@/components/glyph';

interface ProjectCardProps {
  project: Project;
  onOpen: () => void;
  onDuplicate: () => void;
  onDelete: () => void;
}

// Variação editorial estável por projeto (itálico WONK em ~metade dos heros).
function isItalicHero(id: string): boolean {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) | 0;
  return (h & 1) === 1;
}

function heroWord(name: string): string {
  const first = name.trim().split(/\s+/)[0] ?? '';
  return first.length > 12 ? `${first.slice(0, 11)}…` : first || 'Sem nome';
}

const iconBtnStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: 26,
  height: 26,
  borderRadius: 'var(--r-sm)',
  border: '1px solid var(--border)',
  background: 'color-mix(in srgb, var(--bg-deep) 72%, transparent)',
  backdropFilter: 'blur(6px)',
  color: 'var(--text-secondary)',
  cursor: 'pointer',
  transition: 'color 120ms var(--ease-editorial), border-color 120ms var(--ease-editorial)',
};

export default function ProjectCard({ project, onOpen, onDuplicate, onDelete }: ProjectCardProps) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  const scenes   = project.timeline.filter((i): i is Scene => 'elements' in i);
  const duration = project.timeline.reduce((acc, i) => acc + i.duration, 0);
  const italic   = isItalicHero(project.id);

  return (
    <div
      role="button"
      tabIndex={0}
      data-testid="project-card"
      aria-label={`Abrir projeto ${project.name}`}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen();
        }
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={{
        background: 'var(--bg-surface)',
        border: `1px solid ${hovered ? 'var(--accent)' : 'var(--border)'}`,
        borderRadius: 'var(--r-md)',
        overflow: 'hidden',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        textAlign: 'left',
        outline: 'none',
        transform: hovered ? 'translateY(-2px)' : 'none',
        boxShadow: focused
          ? '0 0 0 2px var(--bg-deep), 0 0 0 4px var(--accent)'
          : hovered
            ? '0 8px 24px -8px rgba(0,0,0,0.5), 0 0 0 3px var(--accent-soft)'
            : 'none',
        transition: 'all 120ms var(--ease-editorial)',
      }}
    >
      <div
        style={{
          position: 'relative',
          aspectRatio: '16 / 9',
          background: 'var(--bg-void, #15192A)',
          borderBottom: '1px solid var(--border)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: '7%',
            top: '28%',
            fontFamily: 'var(--font-display)',
            fontWeight: italic ? 700 : 900,
            fontSize: 'clamp(28px, 2.6vw, 44px)',
            color: 'var(--text-primary)',
            letterSpacing: '-0.05em',
            lineHeight: 0.9,
            fontStyle: italic ? 'italic' : 'normal',
            fontVariationSettings: italic
              ? "'opsz' 144, 'SOFT' 80, 'WONK' 1"
              : "'opsz' 144, 'SOFT' 30",
          }}
        >
          {heroWord(project.name)}
        </div>
        <div
          style={{
            position: 'absolute',
            right: 10,
            bottom: 8,
            fontFamily: 'var(--font-mono)',
            fontSize: 9,
            color: 'var(--text-muted)',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {formatDuration(duration)}
        </div>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'radial-gradient(circle at 1px 1px, rgba(240,231,213,0.04) 1px, transparent 0)',
            backgroundSize: '12px 12px',
            pointerEvents: 'none',
          }}
        />

        {hovered && (
          <>
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(180deg, transparent 40%, rgba(13,16,32,0.7) 100%)',
                pointerEvents: 'none',
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: 10,
                right: 10,
                bottom: 8,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <GlyphButton
                variant="primary"
                size="sm"
                data-testid="card-open"
                onClick={(e) => { e.stopPropagation(); onOpen(); }}
              >
                Abrir
              </GlyphButton>
              <div style={{ display: 'flex', gap: 4 }}>
                <button
                  aria-label={`Duplicar ${project.name}`}
                  data-testid="card-duplicate"
                  onClick={(e) => { e.stopPropagation(); onDuplicate(); }}
                  style={iconBtnStyle}
                  onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--text-primary)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-secondary)'; }}
                >
                  <IconCopy size={12} />
                </button>
                <button
                  aria-label={`Excluir ${project.name}`}
                  data-testid="card-delete"
                  onClick={(e) => { e.stopPropagation(); onDelete(); }}
                  style={iconBtnStyle}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = 'var(--danger)';
                    e.currentTarget.style.borderColor = 'var(--danger)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'var(--text-secondary)';
                    e.currentTarget.style.borderColor = 'var(--border)';
                  }}
                >
                  <IconTrash size={12} />
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      <div style={{ padding: '10px 12px', display: 'flex', flexDirection: 'column', gap: 4 }}>
        <div
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 13,
            fontWeight: 600,
            color: 'var(--text-primary)',
            letterSpacing: '-0.01em',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {project.name}
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontFamily: 'var(--font-mono)',
            fontSize: 9.5,
            color: 'var(--text-muted)',
            letterSpacing: '0.04em',
          }}
        >
          <span>{formatRelative(project.updatedAt)}</span>
          <span>{scenes.length} {scenes.length === 1 ? 'cena' : 'cenas'}</span>
        </div>
      </div>
    </div>
  );
}
