# CLAUDE.md — Glyph (by Mora): Gerador de Ensaios Visuais

## Sobre o Projeto

Glyph é um software desktop open-source para criação de ensaios visuais e apresentações com controle estético granular. Foco em lettering dinâmico, composição visual expressiva e tipografia — não é um editor de vídeo linear.

Chamava-se PEG até o rebrand de 2026-04-01 (commit `5189d2e`). O nome sobrevive na pasta do repositório e em identificadores internos (`peg-project` no persist do store, `application/peg-asset` no MIME de drag, `pegId` no canvas) — trocá-los é breaking change, então ficaram.

## A Equipe

| Membro | Papel |
|---|---|
| **César (Boss)** | Visionário e tomador de decisões final. Aprova o resultado visual de cada fase (gate bloqueante) e verifica em runtime |
| **Claude** | Planejamento, implementação, verificação e contestação |
| **TestSprite** | QA automatizado — crash, página em branco e regressão grosseira |
| **Claude Design** | Handoff de protótipo e design system, sob demanda |

O papel de Gerente de Planejamento foi exercido pelo **Antigravity** de 2026-03-31 a 2026-04-30 e está vago desde 2026-07-16; as responsabilidades passaram para o Claude. O roadmap Glyph DS (F1–F8) que dirige o trabalho de hoje saiu do plano-mestre assinado por ele. Ver `planos/LEGADO-ANTIGRAVITY.md` e `agents.md`.

## Regras de Fluxo de Trabalho

### Antes de Escrever Código
1. Ler `planos/product_specification.md`
2. Ler o plano de implementação mais recente em `planos/`
3. Verificar o backlog atual em `planos/tarefas.md`

### Após Cada Entrega Significativa
- Atualizar `fixes/patch_notes.md` com as mudanças e aprendizados
- Se um bug foi corrigido, registrar em `fixes/bug_fix.md` com a solução detalhada

## Stack Tecnológico

| Camada | Tecnologia |
|---|---|
| Desktop Wrapper | Tauri (Rust) |
| Frontend / UI | Next.js (Static Export) |
| Estilo | Tailwind CSS v4 + tokens do Glyph DS em `src/app/globals.css` |
| Ícones | `lucide-react` |
| Canvas | `Fabric.js` (o drag & drop do canvas é HTML5 nativo) |
| Reorder de cenas | `@dnd-kit/core` — só na timeline, não no canvas |
| Estado Global | `Zustand` |
| Renderização | FFmpeg do PATH, invocado via `std::process` no Rust |
| Linguagem | TypeScript |

## Estrutura do Projeto

```
src/                 # Frontend (Next.js)
  app/               # Next.js App Router + globals.css (tokens do DS)
  components/
    canvas/          # Lógica Fabric.js
    glyph/           # Primitivas do Glyph DS (F1)
    timeline/        # UI de sequenciamento de cenas
    typography/      # Componentes de lettering
    ui/              # Elementos de UI compartilhados
  hooks/             # Custom hooks para Tauri/FFmpeg
  store/             # Zustand — estado do projeto JSON
  types/             # Tipos compartilhados
  utils/
    ffmpeg/          # Builders de comandos FFmpeg
    parsers/         # Cena → JSON e vice-versa

src-tauri/           # Backend (Rust)
  src/main.rs        # 6 linhas — só chama app_lib::run()
  src/lib.rs         # Registro dos comandos Tauri
  src/export.rs      # write_frames / export_video / cleanup_frames
  src/gpu.rs         # detect_gpu_encoder
  build.rs
  Cargo.toml
  tauri.conf.json    # Configuração do app

planos/              # Planos de fase e roadmap (Claude)
fixes/               # Histórico de mudanças e bugs
testsprite_tests/    # Suíte TestSprite (Python/Playwright)
.design-bundle/      # Handoff do Claude Design — não editar
```

## Comandos Principais

```bash
npm install          # Instalar dependências
npm run dev          # Next.js dev (frontend isolado)
npm run build        # Build estático (Next) — é o que o Tauri invoca
npm run lint         # Lint
npm run tauri dev    # App completo em modo dev
npm run tauri build  # Build de produção
npx tsc --noEmit     # Typecheck — ritual manual, não é gate de build
```

Não existem scripts de teste no `package.json`. A suíte TestSprite roda pelo próprio TestSprite.

## Contexto de Desenvolvimento

- **Plataforma-alvo:** Windows e Linux
- **Formatos de entrada:** `.png`, `.jpg`, GIF, vídeo (`.mp4`, `.mov`)
- **Formato de saída:** `.mp4` (H.264), hardcoded, sem seletor
- **Requisitos do sistema:** Rust, Node.js 18+, FFmpeg no PATH
- **Licença:** existe um `LICENSE` Apache-2.0 commitado, mas sem titular preenchido, e o `Cargo.toml` declara `license = ""`. Na prática, indefinida — decisão do César

## Princípios de Código

- Não adicione complexidade além do que foi pedido
- Preview usa filtros CSS; exportação usa FFmpeg equivalente
- Estado do projeto é serializado como JSON (estrutura de cenas)
- Comandos FFmpeg são construídos via builders em `src/utils/ffmpeg/`
- Se o plano previu a objeção e decidiu contra, a objeção já foi respondida — não corte escopo que o plano decidiu manter
- Verde não significa correto. Diga o que foi verificado e como

## Dívidas conhecidas

- `next.config.ts` declara `typescript.ignoreBuildErrors: true`, e `next build` é o único caminho de build. **Erro de tipo não impede build.** Baseline tolerado: 3 erros TS2344 do Fabric v6 em `src/utils/ffmpeg/frameExporter.ts`, arrastados como pré-existentes desde a v0.8.0
- Cerca de 56% da suíte TestSprite tem asserção tautológica e não pode falhar
- O princípio "não mockar comandos Tauri", que este arquivo pregava, está contradito pelo próprio código: o mock vive em produção (`useTauri.ts:19`, `ExportModal.tsx:61-65`) e a Fase 5 fechou por esse caminho. Ficou registrado como dívida em vez de princípio

---
## Nota de limpeza de disco (Claude / 2026-06-28)
As pastas recriaveis deste projeto (node_modules, .venv, venv, __pycache__, dist, build, .next, target) podem ter sido removidas para liberar espaco em disco. NAO trate a ausencia delas como problema do projeto -- restaure com o gerenciador de pacotes (npm install / pip install / cargo build). O codigo-fonte e os dados versionados estao intactos.

---
## Nota de sucessão (Claude / 2026-07-16)
César comunicou hoje que deixou de usar Gemini/Antigravity e passou a usar Claude para tudo, inclusive para contestá-lo, e determinou que os documentos de equipe fossem corrigidos preservando o legado do papel encerrado. O papel de Gerente de Planejamento, exercido pelo Antigravity entre 2026-03-31 e 2026-04-30, está vago desde hoje, e suas responsabilidades passaram para o Claude; o registro factual do que ele produziu, incluindo o plano-mestre de 2026-04-30 que ainda faseia o trabalho corrente, está em planos/LEGADO-ANTIGRAVITY.md, e os cinco planos que ele assinou não devem ser reescritos porque são a única prova de autoria que existe, já que o git registra todos os commits como sendo do César. Nesta mesma passada foram corrigidas afirmações que este arquivo vinha fazendo e que a apuração provou falsas: o produto se chama Glyph desde 2026-04-01 e o nome PEG não aparecia uma única vez aqui, o src/main.rs não contém os comandos Tauri (tem seis linhas e delega para lib.rs, export.rs e gpu.rs), as pastas tests/unit e tests/integration nunca existiram em nenhum dos vinte e dois commits deste repositório e os comandos npm run test:unit e test:integration que este documento prometia também não, a saída é apenas .mp4 e o .mov é formato de entrada, e o princípio que proibia mock de comandos Tauri era contradito pelo próprio código de produção. A apuração que sustenta esta reescrita usou refutação adversarial de cada afirmação antes de virar linha de documento, e derrubou dois terços do que havia sido levantado, inclusive premissas do próprio pedido; o que não pôde ser provado ficou declarado como não provado em vez de arredondado.
