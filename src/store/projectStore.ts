import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// ---------- Tipos ----------

export type AssetType = 'image' | 'video' | 'gif' | 'text';

export interface ElementTransform {
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  scaleX: number;
  scaleY: number;
}

export type AnimationEffect = 'none' | 'tremor' | 'neon' | 'ticker';

export interface SceneElement {
  id: string;
  type: AssetType;
  src?: string;            // caminho local para imagem/vídeo/gif
  text?: string;           // para elementos de texto
  startTime: number;
  endTime: number;
  transform: ElementTransform;
  zIndex: number;
  // Tipografia
  fontFamily?: string;
  fontSize?: number;
  fill?: string;           // cor do texto
  isLetterChar?: boolean;  // caractere individual vindo de um split
  animationEffect?: AnimationEffect;
}

export type TransitionType = 'cut' | 'fade';

export type PauseType = 'black' | 'vhs' | 'solid';

export interface Scene {
  id: string;
  name: string;
  duration: number;        // segundos
  elements: SceneElement[];
  transition: TransitionType;
}

export interface ActivePause {
  id: string;
  type: PauseType;
  duration: number;        // segundos
  color?: string;          // usado quando type === 'solid'
}

export type TimelineItem = Scene | ActivePause;

export interface AudioElement {
  id: string;
  src: string;          // Caminho local do arquivo
  startTime: number;    // Início no Tempo Global (segundos)
  duration: number;     // Duração do recorte
  offset: number;       // Início dentro do arquivo original
  volume: number;       // Ganho (0.0 a 1.0)
  noiseReduction: boolean;
}

export interface AudioTrack {
  id: string;
  name: string;
  type: 'vo' | 'bgm';   // Narração ou Fundo
  elements: AudioElement[];
}

export interface Project {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  timeline: TimelineItem[]; // cenas e pausas em ordem
  audioTracks: AudioTrack[]; // Trilhas de áudio multi-camada
  activeSceneId: string | null;
  currentTime: number;      // Playhead global em segundos
  width: number;            // resolução do projeto (px)
  height: number;
  fps: number;
}

export interface ProjectInit {
  width?: number;
  height?: number;
  fps?: number;
}

// ---------- Store ----------

export type EditorTool = 'V' | 'T' | 'H'; // V=selecionar · T=texto · H=mão/pan

interface ProjectStore {
  projects: Project[];             // biblioteca (persistida)
  activeProjectId: string | null;  // persistido — reabre onde parou
  project: Project | null;         // cópia ativa em memória (derivada na hidratação)

  // UI do Editor (efêmero — não persiste)
  selectedElementId: string | null;
  tool: EditorTool;
  showRuler: boolean;
  selectElement: (id: string | null) => void;
  setTool: (tool: EditorTool) => void;
  toggleRuler: () => void;

  // Projeto
  createProject: (name: string, init?: ProjectInit) => void;
  openProject: (id: string) => void;
  closeProject: () => void;
  deleteProject: (id: string) => void;
  duplicateProject: (id: string) => void;
  setActiveScene: (id: string) => void;
  seekTo: (time: number) => void;

  // Cenas
  addScene: () => void;
  removeScene: (id: string) => void;
  reorderTimeline: (from: number, to: number) => void;
  updateScene: (id: string, patch: Partial<Scene>) => void;

  // Pausas
  addPause: (type: PauseType, duration: number, color?: string) => void;

  // Elementos
  addElement: (sceneId: string, element: SceneElement) => void;
  updateElement: (sceneId: string, elementId: string, patch: Partial<SceneElement>) => void;
  removeElement: (sceneId: string, elementId: string) => void;

  // Áudio (Fase 7)
  addAudioTrack: (type: AudioTrack['type']) => void;
  removeAudioTrack: (id: string) => void;
  addAudioElement: (trackId: string, element: Omit<AudioElement, 'id'>) => void;
  updateAudioElement: (trackId: string, elementId: string, patch: Partial<AudioElement>) => void;
  removeAudioElement: (trackId: string, elementId: string) => void;
}

export const DEFAULT_WIDTH  = 1280;
export const DEFAULT_HEIGHT = 720;
export const DEFAULT_FPS    = 30;

function uid(): string {
  return Math.random().toString(36).slice(2, 10);
}

function now(): string {
  return new Date().toISOString();
}

function defaultScene(index: number): Scene {
  return {
    id: uid(),
    name: `Cena ${index}`,
    duration: 5,
    elements: [],
    transition: 'cut',
  };
}

// Preenche campos ausentes em projetos gravados por schemas antigos
// (audioTracks/currentTime pré-Fase 7; width/height/fps pré-F2).
function backfill(p: Project): Project {
  return {
    ...p,
    timeline:    p.timeline ?? [],
    audioTracks: p.audioTracks ?? [],
    currentTime: p.currentTime ?? 0,
    width:       p.width ?? DEFAULT_WIDTH,
    height:      p.height ?? DEFAULT_HEIGHT,
    fps:         p.fps ?? DEFAULT_FPS,
  };
}

type ActiveSlice = Pick<ProjectStore, 'project' | 'projects'>;

// Toda mutação do projeto ativo passa por aqui: atualiza a cópia em memória e o
// registro na biblioteca de uma vez (write-through), evitando divergência.
// `touch=false` para estado de playback (seek/cena ativa), que não é "edição".
function withActive(
  s: ActiveSlice,
  up: (p: Project) => Partial<Project>,
  touch = true
): Partial<ActiveSlice> {
  if (!s.project) return {};
  const project: Project = {
    ...s.project,
    ...up(s.project),
    ...(touch ? { updatedAt: now() } : {}),
  };
  return {
    project,
    projects: s.projects.map((p) => (p.id === project.id ? project : p)),
  };
}

export const useProjectStore = create<ProjectStore>()(
  persist(
    (set) => ({
      projects: [],
      activeProjectId: null,
      project: null,

      // UI do Editor (efêmero)
      selectedElementId: null,
      tool: 'V',
      showRuler: true,
      selectElement: (id) => set({ selectedElementId: id }),
      setTool: (tool) => set({ tool }),
      toggleRuler: () => set((s) => ({ showRuler: !s.showRuler })),

      createProject: (name, init) =>
        set((s) => {
          const firstScene = defaultScene(1);
          const project: Project = {
            id: uid(),
            name,
            createdAt: now(),
            updatedAt: now(),
            timeline: [firstScene],
            audioTracks: [
              { id: uid(), name: 'Narração', type: 'vo', elements: [] },
              { id: uid(), name: 'Música de Fundo', type: 'bgm', elements: [] },
            ],
            activeSceneId: firstScene.id,
            currentTime: 0,
            width:  init?.width ?? DEFAULT_WIDTH,
            height: init?.height ?? DEFAULT_HEIGHT,
            fps:    init?.fps ?? DEFAULT_FPS,
          };
          return {
            projects: [...s.projects, project],
            activeProjectId: project.id,
            project,
          };
        }),

      openProject: (id) =>
        set((s) => {
          const project = s.projects.find((p) => p.id === id);
          if (!project) return {};
          return { project, activeProjectId: id, selectedElementId: null };
        }),

      closeProject: () =>
        set({ project: null, activeProjectId: null, selectedElementId: null }),

      deleteProject: (id) =>
        set((s) => ({
          projects: s.projects.filter((p) => p.id !== id),
          ...(s.activeProjectId === id
            ? { project: null, activeProjectId: null, selectedElementId: null }
            : {}),
        })),

      duplicateProject: (id) =>
        set((s) => {
          const source = s.projects.find((p) => p.id === id);
          if (!source) return {};
          const copy: Project = {
            ...structuredClone(source),
            id: uid(),
            name: `${source.name} (cópia)`,
            createdAt: now(),
            updatedAt: now(),
          };
          return { projects: [...s.projects, copy] };
        }),

      setActiveScene: (id) =>
        set((s) => withActive(s, () => ({ activeSceneId: id }), false)),

      seekTo: (time) =>
        set((s) => withActive(s, () => ({ currentTime: time }), false)),

      addScene: () =>
        set((s) =>
          withActive(s, (p) => {
            const scenes = p.timeline.filter((i): i is Scene => 'elements' in i);
            const scene = defaultScene(scenes.length + 1);
            return { timeline: [...p.timeline, scene], activeSceneId: scene.id };
          })
        ),

      removeScene: (id) =>
        set((s) =>
          withActive(s, (p) => {
            const timeline = p.timeline.filter((i) => i.id !== id);
            const activeSceneId =
              p.activeSceneId === id
                ? (timeline.find((i): i is Scene => 'elements' in i)?.id ?? null)
                : p.activeSceneId;
            return { timeline, activeSceneId };
          })
        ),

      reorderTimeline: (from, to) =>
        set((s) =>
          withActive(s, (p) => {
            const timeline = [...p.timeline];
            const [item] = timeline.splice(from, 1);
            timeline.splice(to, 0, item);
            return { timeline };
          })
        ),

      updateScene: (id, patch) =>
        set((s) =>
          withActive(s, (p) => ({
            timeline: p.timeline.map((i) =>
              i.id === id && 'elements' in i ? { ...i, ...patch } : i
            ),
          }))
        ),

      addPause: (type, duration, color) =>
        set((s) =>
          withActive(s, (p) => ({
            timeline: [...p.timeline, { id: uid(), type, duration, color } as ActivePause],
          }))
        ),

      addElement: (sceneId, element) =>
        set((s) =>
          withActive(s, (p) => ({
            timeline: p.timeline.map((i) =>
              i.id === sceneId && 'elements' in i
                ? { ...i, elements: [...i.elements, element] }
                : i
            ),
          }))
        ),

      updateElement: (sceneId, elementId, patch) =>
        set((s) =>
          withActive(s, (p) => ({
            timeline: p.timeline.map((i) => {
              if (i.id !== sceneId || !('elements' in i)) return i;
              return {
                ...i,
                elements: i.elements.map((el) =>
                  el.id === elementId ? { ...el, ...patch } : el
                ),
              };
            }),
          }))
        ),

      removeElement: (sceneId, elementId) =>
        set((s) =>
          withActive(s, (p) => ({
            timeline: p.timeline.map((i) => {
              if (i.id !== sceneId || !('elements' in i)) return i;
              return { ...i, elements: i.elements.filter((el) => el.id !== elementId) };
            }),
          }))
        ),

      // --- Áudio (Fase 7) ---

      addAudioTrack: (type) =>
        set((s) =>
          withActive(s, (p) => ({
            audioTracks: [
              ...p.audioTracks,
              {
                id: uid(),
                name: type === 'vo' ? 'Narração' : 'Trilha Sonora',
                type,
                elements: [],
              },
            ],
          }))
        ),

      removeAudioTrack: (id) =>
        set((s) =>
          withActive(s, (p) => ({
            audioTracks: p.audioTracks.filter((t) => t.id !== id),
          }))
        ),

      addAudioElement: (trackId, element) =>
        set((s) =>
          withActive(s, (p) => ({
            audioTracks: p.audioTracks.map((t) =>
              t.id === trackId
                ? { ...t, elements: [...t.elements, { ...element, id: uid() }] }
                : t
            ),
          }))
        ),

      updateAudioElement: (trackId, elementId, patch) =>
        set((s) =>
          withActive(s, (p) => ({
            audioTracks: p.audioTracks.map((t) => {
              if (t.id !== trackId) return t;
              return {
                ...t,
                elements: t.elements.map((el) =>
                  el.id === elementId ? { ...el, ...patch } : el
                ),
              };
            }),
          }))
        ),

      removeAudioElement: (trackId, elementId) =>
        set((s) =>
          withActive(s, (p) => ({
            audioTracks: p.audioTracks.map((t) => {
              if (t.id !== trackId) return t;
              return { ...t, elements: t.elements.filter((el) => el.id !== elementId) };
            }),
          }))
        ),
    }),
    {
      name: 'peg-project',
      // Persiste só a biblioteca; a cópia ativa (`project`) é derivada na
      // hidratação e o estado de UI (tool/seleção/ruler) é efêmero.
      partialize: (s) => ({ projects: s.projects, activeProjectId: s.activeProjectId }),
      // Migração: schema antigo era { project: Project | null } (projeto único).
      merge: (persisted, current) => {
        const p = persisted as {
          project?: Project | null;
          projects?: Project[];
          activeProjectId?: string | null;
        } | undefined;

        let projects = p?.projects ?? [];
        let activeProjectId = p?.activeProjectId ?? null;

        if (!p?.projects && p?.project) {
          projects = [p.project];
          activeProjectId = p.project.id;
        }

        projects = projects.map(backfill);
        const project = projects.find((x) => x.id === activeProjectId) ?? null;

        return {
          ...current,
          projects,
          activeProjectId: project ? activeProjectId : null,
          project,
        };
      },
    }
  )
);
