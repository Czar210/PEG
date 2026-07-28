'use client';

import React, { useCallback, useState } from 'react';
import { useProjectStore } from '@/store/projectStore';
import type { ProjectInit } from '@/store/projectStore';
import { APP_VERSION } from '@/version';
import DashboardSidebar from './DashboardSidebar';
import ProjectCard from './ProjectCard';
import NewProjectCard from './NewProjectCard';
import EmptyDashboard from './EmptyDashboard';
import NewProjectModal from './NewProjectModal';
import ModalShell from './ModalShell';
import Toast from './Toast';
import { GlyphButton } from '@/components/glyph';

export default function Dashboard() {
  const projects         = useProjectStore((s) => s.projects);
  const createProject    = useProjectStore((s) => s.createProject);
  const openProject      = useProjectStore((s) => s.openProject);
  const deleteProject    = useProjectStore((s) => s.deleteProject);
  const duplicateProject = useProjectStore((s) => s.duplicateProject);

  const [showNew, setShowNew]         = useState(false);
  const [showAbout, setShowAbout]     = useState(false);
  const [deleteTarget, setDeleteTgt]  = useState<string | null>(null);
  const [toast, setToast]             = useState<string | null>(null);

  const soon = useCallback((label: string) => setToast(`${label} — em breve`), []);

  const sorted = [...projects].sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  );
  const isEmpty = sorted.length === 0;
  const pendingDelete = deleteTarget
    ? projects.find((p) => p.id === deleteTarget) ?? null
    : null;

  function handleCreate(name: string, init: ProjectInit) {
    createProject(name, init);
    setShowNew(false);
  }

  return (
    <div
      style={{
        height: '100vh',
        width: '100%',
        display: 'flex',
        background: 'var(--bg-deep)',
        overflow: 'hidden',
      }}
    >
      <DashboardSidebar onAbout={() => setShowAbout(true)} onSoon={soon} />

      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            padding: '32px 36px 20px',
            borderBottom: '1px solid var(--border)',
          }}
        >
          <div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 10,
                color: 'var(--text-muted)',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              Projetos · {sorted.length}
            </div>
            <h1
              style={{
                marginTop: 8,
                fontFamily: 'var(--font-display)',
                fontWeight: 900,
                fontSize: 48,
                color: 'var(--text-primary)',
                letterSpacing: '-0.04em',
                lineHeight: 1,
                fontVariationSettings: "'opsz' 144, 'SOFT' 30",
              }}
            >
              O respiro
              <br />
              <span
                style={{
                  fontStyle: 'italic',
                  color: 'var(--accent)',
                  fontVariationSettings: "'opsz' 144, 'SOFT' 80, 'WONK' 1",
                }}
              >
                do ensaio visual.
              </span>
            </h1>
          </div>
          {/* No empty state o CTA vive dentro do EmptyDashboard — evita accent duplicado. */}
          {!isEmpty && (
            <GlyphButton
              variant="primary"
              size="md"
              data-testid="new-project"
              onClick={() => setShowNew(true)}
            >
              + Novo Projeto
            </GlyphButton>
          )}
        </div>

        {isEmpty ? (
          <EmptyDashboard onNew={() => setShowNew(true)} onSoon={soon} />
        ) : (
          <div style={{ flex: 1, overflowY: 'auto', padding: '24px 36px 36px' }}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                gap: 16,
              }}
            >
              <NewProjectCard onClick={() => setShowNew(true)} />
              {sorted.map((p) => (
                <ProjectCard
                  key={p.id}
                  project={p}
                  onOpen={() => openProject(p.id)}
                  onDuplicate={() => duplicateProject(p.id)}
                  onDelete={() => setDeleteTgt(p.id)}
                />
              ))}
            </div>
          </div>
        )}
      </main>

      {showNew && (
        <NewProjectModal onClose={() => setShowNew(false)} onCreate={handleCreate} />
      )}

      {toast && <Toast message={toast} onDismiss={() => setToast(null)} />}

      {pendingDelete && (
        <ModalShell
          title="Excluir projeto"
          subtitle={pendingDelete.name}
          width={400}
          onClose={() => setDeleteTgt(null)}
          footer={
            <>
              <GlyphButton variant="ghost" size="sm" onClick={() => setDeleteTgt(null)}>
                Cancelar
              </GlyphButton>
              <GlyphButton
                variant="danger"
                size="sm"
                data-testid="confirm-delete"
                onClick={() => {
                  deleteProject(pendingDelete.id);
                  setDeleteTgt(null);
                }}
              >
                Excluir
              </GlyphButton>
            </>
          }
        >
          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 13,
              color: 'var(--text-secondary)',
              lineHeight: 1.55,
              margin: 0,
            }}
          >
            Esta ação remove o projeto e todas as suas cenas de forma permanente. Não há
            como desfazer.
          </p>
        </ModalShell>
      )}

      {showAbout && (
        <ModalShell
          title="Sobre o Glyph"
          subtitle={`v${APP_VERSION} · Core`}
          width={420}
          onClose={() => setShowAbout(false)}
          footer={
            <GlyphButton variant="ghost" size="sm" onClick={() => setShowAbout(false)}>
              Fechar
            </GlyphButton>
          }
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                fontSize: 24,
                color: 'var(--text-primary)',
                letterSpacing: '-0.03em',
                lineHeight: 1.1,
              }}
            >
              Software de autoria visual com controle estético granular.
            </div>
            <p
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 13,
                color: 'var(--text-secondary)',
                lineHeight: 1.55,
                margin: 0,
              }}
            >
              Ensaios visuais, lettering dinâmico e composição expressiva — feito pela Mora.
              Open-source, offline-first, exportação via FFmpeg.
            </p>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 10,
                color: 'var(--text-muted)',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
              }}
            >
              Glyph Core · v{APP_VERSION} — Glyph Obsidian · em breve
            </div>
          </div>
        </ModalShell>
      )}
    </div>
  );
}
