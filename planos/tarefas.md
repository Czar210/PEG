# Controle de Fases — Glyph (by Mora)
Criado: 2026-04-01 · Última atualização: 2026-07-16

Este arquivo rastreia o progresso macro das fases do projeto **Glyph (v1.4)**. É a **fonte de verdade** das fases — o `.speckit` espelha e, em caso de divergência, este arquivo vence.

**Manutenção:** Claude, desde 2026-06-15. Antes disso o arquivo pertencia ao papel de Planejamento exercido pelo Antigravity (ver [LEGADO-ANTIGRAVITY.md](LEGADO-ANTIGRAVITY.md)). Ao fechar cada fase, reconferir a tabela "Estado dos papéis" em `agents.md`.

- [x] **Fase 0: Setup & Ambiente** (Tauri Init, Rust Bridge)
- [x] **Fase 1: Fundação** (Design System, Store, Dashboard)
- [x] **Fase 2: Motor do Canvas** (Fabric.js, Imagens/Vídeos, Transformações)
- [x] **Fase 3: Cenas e Timeline** (Reordenação, Pausas Ativas, Transições)
- [x] **Fase 4: Tipografia & GIF** (Lettering Split, GIFs, Efeitos) — **CONCLUÍDA** *(TC011/TC021/TC022 corrigidos; TC021_manual: PASSOU)*
- [x] **Fase 5: Exportação** (FFmpeg Pipeline, GPU Detection) — **CONCLUÍDA** *(UI + mock: TC028 + TC100 PASSOU). **2026-07-28: o caminho real rodou pela primeira vez** e gerou um mp4 verificado por ffprobe (h264, 640×360, 24fps, 72 frames, 3,000s). Achou e corrigiu 2 defeitos que só a execução revelava: o mp4 nascia dentro da pasta que o `cleanup_frames` apaga (a exportação se destruía sozinha) e o caminho era relativo ao cwd do processo. Falta ainda executar dentro do Tauri de verdade — a verificação usou shim da IPC.*
- [x] **Fase 6: Branding & Refactor** (Migração oficial para Glyph e Identidade Mora) — **CONCLUÍDA**
    - [x] Rebrand PEG → Glyph (commits + push para Mora-Org/Glyph)
    - [x] **v2a: Refinamento Visual Timeline** — contraste e badges aplicados (refinamento completo anotado pós-Fase 8)
- [/] **Fase 7: Áudio & Sync** (Avançado: Noise Removal, Multi-track) — **EM EXECUÇÃO**
    - [x] **v2b: Playhead & Ruler Integration** — *integrado, build verde, verificação visual OK e TestSprite sem regressões (v0.8.0). Eixo de tempo único (gutter + coluna scrollável), playhead com scrubbing + transporte play/pause, áudio alinhado às cenas. TestSprite: 10/15 (as 5 falhas são ambientais/automação/caso inválido, não regressões — ver `testsprite_tests/testsprite-mcp-test-report.md`). Pendente p/ fechar a fase: cobertura de teste específica de áudio + aprovação final do Boss.*
- [ ] **Fase 8: Ferramentas Artísticas** (Avançado: Eraser Tool, Clipping Masks, HSL)
- [ ] **Fase 8.5: Polimento Visual UI** (refinamento completo da Timeline e Editor) — ver `planos/ui_melhorias_timeline.md`
    - [ ] Altura da barra da timeline (~80px fixo)
    - [ ] Padding interno nos cartões de cena
    - [ ] Botões "Cena" e "Pausa" com mais respiro
    - [ ] Botões do topo (Lettering/Exportar) com padding
- [ ] **Track Redesign Editorial: Glyph DS** (overhaul visual completo; faseado pelo plano-mestre de 2026-04-30, elaborado por **Antigravity** com handoff do **Claude Design**) — ver [`plano_implementacao_2026-04-30_v1_glyph_redesign_master.md`](plano_implementacao_2026-04-30_v1_glyph_redesign_master.md)
    - [x] **F1 — Fundação DS** (tokens, Fraunces/Geist/Geist Mono, primitivas) — *bloqueia tudo* — [plano](plano_implementacao_2026-04-30_v1_redesign_F1_fundacao.md)
    - [/] **F2 — Dashboard + Novo Projeto** (rail nav, headline editorial, grid de cards, modal com presets) — *commitada e verificada em 2026-07-28 (v0.10.0, commits `2ea620b` + `d0aa895`). Os 4 bloqueadores da auditoria de 2026-07-16 estão fechados: rail com os 4 items (Importar/Configurações respondem toast "Em breve", conforme o §7), empty state com os 2 CTAs, NumField virou `role=spinbutton` navegável por teclado, e o campo em erro passou a mostrar foco. A verificação revelou um bug fora do escopo da auditoria: no `GlyphInput` o `{...props}` era espalhado depois dos handlers, o `onBlur` do chamador substituía o interno e o ring de foco ficava aceso permanentemente — corrigido. Playwright 21/21 PASS, 0 erros de console. **Decisão tomada:** "Criar Projeto" deixa de ser `disabled` com nome vazio, porque o §5 e o TC_DSH_004 pressupõem um submit clicável — reverter reabre o critério. **🚩 Pendente p/ fechar: só a decisão do Boss sobre o accent único** (o §5 proíbe dois amarelos na tela e os §3.1/§3.2 pedem três; hoje são o "y" do wordmark, a headline e o CTA). Nada de código.* — [plano](plano_implementacao_2026-04-30_v1_redesign_F2_dashboard.md)
    - [/] **F3 — Editor Shell** (Topbar + Sidebar 4 tabs) — *implementado + verificado via Playwright (v0.9.0): topbar editorial, sidebar 4 abas, palette Indigo, sem erros de console, tsc sem erros novos. **Habilita F4/F5/F6/F7.** ~~TestSprite regenerado~~ — cumprido em `6a68b97` (2026-06-15), posterior a esta linha. **🚩 Pendente p/ fechar: só a aprovação visual do Boss (auditoria de acento).*** — [plano](plano_implementacao_2026-04-30_v1_redesign_F3_editor_shell.md)
    - [x] **F4 — Canvas + Properties** (chrome, tool strip, ruler, Properties panel contextual) — **CONCLUÍDA** *(F4a v0.9.1 + F4b v0.9.2, verificadas via Playwright). Chrome do canvas (ToolStrip V/T/H, StatusBar, Ruler, "Cena em branco." Fraunces italic) + Properties contextual com binding ao vivo (Tamanho 72→273 ao vivo + persist no commit), modo Texto/Cena, LetteringPanel roteado pelo mesmo applyPatch. Handles neutros + onCommit nas primitivas (aprovação do Boss). **Habilita F6.** Polish pendente: trilha de slider accent→neutra; TestSprite TC_CAN_001..007. Campos sem schema (opacidade/peso/tracking → F6; fundo/áudio da cena → expandir Scene).* — [plano](plano_implementacao_2026-04-30_v1_redesign_F4_canvas_props.md)
    - [/] **F5 — Timeline + SceneList** (ruler, transport J/K/L, waveforms, scene cards, transition badges) — *implementado + verificado via Playwright (v0.9.3): cards de cena Fraunces + pausas + TransitionBadges intercalados, régua de eixo único, playhead chip yellow, transporte de 4 botões (Rewind/Play-Pause/Forward/Stop), atalhos J/K/L/Espaço/. sincronizados ao playhead da store, waveforms procedurais nas trilhas de áudio. Smoke 7/7 PASS, 0 erros de console; tsc/next build verdes. TestSprite 8/15 (0 regressões reais: TC007/TC013 F5 passaram; TC009/TC010 reorder = artefato de automação, reorder confirmado manual; resto ambiental). **🚩 Pendente p/ fechar: NADA de código — só a aprovação visual do Boss** (auditoria de acento playhead vs. cena ativa). Único bloqueio puramente humano do projeto.* — [plano](plano_implementacao_2026-04-30_v1_redesign_F5_timeline_scenelist.md)
    - [ ] **F6 — Lettering Studio** (modal per-glyph com efeitos) — [plano](plano_implementacao_2026-04-30_v1_redesign_F6_lettering_studio.md)
    - [ ] **F7 — Export Modal** (idle/rendering states) — [plano](plano_implementacao_2026-04-30_v1_redesign_F7_export_modal.md)
    - [ ] **F8 — Settings + Erros** (tela de Configurações + ErrorModal reusável) — [plano](plano_implementacao_2026-04-30_v1_redesign_F8_settings_erros.md)
- [ ] **Fase 9: VOID Engine** (AI Video Deletion) — **[Glyph Obsidian]**
    - [ ] Pesquisa de portabilidade ONNX/Rust (Claude Code)
    - [ ] Implementação de quadmask conditioning no Canvas Fabric.js
    - [ ] Integração de inferência nativa no Rust Backend (via ONNX Runtime)

---
> [!IMPORTANT]
> **Prioridade Estratégica:** O desenvolvimento atual foca no **Glyph Core**, que servirá de alicerce tanto para a versão estável quanto para a **Obsidiana** (experimental/IA). A transição para o nome **Glyph** aconteceu na Fase 6, em 2026-04-01 (commit `5189d2e`). Ela não foi concluída: a pasta do repositório ainda se chama `PEG` e o nome sobrevive em identificadores internos cuja troca seria breaking change.

> [!TIP]
> Detalhes granulares no [Plano do MVP v1.3.1](plano_implementacao_2026-03-26_v1.md), no [Plano da Fase 5](plano_implementacao_2026-03-31_v1.md) e no PSD.
