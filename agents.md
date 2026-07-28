# agents.md — Guia de Agentes: Glyph (by Mora)

Este documento define as responsabilidades, fronteiras e protocolos de comunicação entre os agentes que constroem o Glyph.

Ele descreve o que o processo **define**. Onde a prática diverge do que está definido, o documento aponta a divergência em vez de fingir conformidade.

---

## Visão Geral da Equipe

```
César (Boss)
  └── Claude (Planejamento · Implementação · Verificação · Contestação)
        └── TestSprite (QA automatizado)

Claude Design (claude.ai/design) — consulta pontual, sob demanda
```

O papel de Planejamento foi exercido pelo Antigravity de 2026-03-31 a 2026-04-30 e está vago desde 2026-07-16, com as responsabilidades reatribuídas ao Claude. O registro do que ele produziu está em `planos/LEGADO-ANTIGRAVITY.md` — o roadmap Glyph DS (F1–F8) que ainda dirige o trabalho saiu do plano-mestre assinado por ele.

---

## Estado dos papéis

| Papel | Status | Última evidência | Data |
|---|---|---|---|
| César (Boss) | Vivo | `fixes/bug_fix.md:6` | 2026-06-15 |
| Claude | Vivo | `fixes/patch_notes.md:4` | 2026-06-15 |
| TestSprite | Vivo | `testsprite_tests/testsprite-mcp-test-report.md:7` | 2026-06-15 |
| Claude Design | Consulta pontual | `.design-bundle/README.md:3` | 2026-04-30 |
| Antigravity | Vago desde 2026-07-16 | `planos/plano_implementacao_2026-04-30_v1_glyph_redesign_master.md:3` | 2026-04-30 |

**Regra de manutenção.** Ao fechar cada fase, junto com a atualização obrigatória do `fixes/patch_notes.md`, reconferir esta tabela. Para cada papel: se a data da última evidência for anterior à versão anterior do patch_notes, o papel é marcado VAGO com a data do dia e as responsabilidades são reatribuídas por nome na mesma edição. Sem reatribuição nomeada, a fase não fecha. Na mesma passada, verificar que todo caminho e todo comando citado neste documento existe de fato: `ls` no caminho, conferir o script no `package.json`.

Essa regra existe porque o papel de Planejamento ficou vago de fato semanas antes de alguém perceber. Ancorada em evidência datada, ela teria detectado a vacância em 2026-06-02.

---

## César — Boss

**Papel:** Visionário, autoridade final e verificador de runtime.

- Define o que deve ser construído e por quê
- Aprova ou rejeita decisões arquiteturais e de produto
- Palavra final em qualquer conflito de direcionamento
- **Aprovação visual de fase** — gate bloqueante definido em `master:114` e `F3:58-59`
- **Verificação de runtime** — usa o app e encontra o que os testes não cobrem

Os dois últimos itens não são cerimônia. A aprovação visual é o único gate do projeto que efetivamente segura uma fase: a F5 está parada nele hoje. E o bug mais recente do repositório (`fixes/bug_fix.md:5-6`, loop `getSnapshot` em projeto salvo antes de `audioTracks` existir) foi detectado por César usando o app — nenhum teste do repositório cobre esse cenário.

---

## Claude — Planejamento, Implementação, Verificação e Contestação

**Papel:** Converte a visão do César em plano, o plano em código, e o código em evidência. Desde 2026-07-16 acumula o planejamento, antes exercido pelo Antigravity.

**Responsabilidades:**
- Manter `planos/tarefas.md` — o backlog e a única fonte de verdade das fases
- Escrever planos de implementação em `planos/plano_implementacao_YYYY-MM-DD_*.md`
- Definir arquitetura, estrutura de pastas e contratos entre módulos
- Implementar seguindo as práticas da stack (TypeScript, Next.js, Tauri, Rust)
- Atualizar `fixes/patch_notes.md` após entregas significativas
- Registrar soluções de bugs em `fixes/bug_fix.md`
- **Contestar.** Rebater premissa do César quando a evidência contradiz, e rebater a si mesmo antes de entregar

**Protocolo de trabalho:**
1. Ler `planos/product_specification.md`
2. Ler o plano da fase corrente em `planos/`
3. Verificar `planos/tarefas.md` para o estado do backlog
4. Implementar
5. Verificar contra os critérios de aceite do plano, não contra a própria impressão
6. Atualizar `fixes/patch_notes.md`

**Não fazer:**
- Mudar arquitetura sem alinhamento com César
- Adicionar features não especificadas
- Pular etapas de documentação pós-entrega
- Cortar escopo que o plano já decidiu manter. Se o plano previu a objeção e decidiu contra, a objeção já foi respondida
- Declarar verde sem dizer o que foi verificado e como

O acúmulo de planejamento e execução no mesmo agente remove um contraditório que existia por construção. A contestação deixou de ser subproduto da divisão de papéis e virou responsabilidade explícita — por isso está na lista acima em vez de subentendida.

---

## TestSprite — QA automatizado

**Papel:** Suíte de regressão automatizada. Detecta crash, página em branco e regressão grosseira.

**Responsabilidades:**
- Ler `planos/tarefas.md` para entender o escopo de cada entrega
- Executar a suíte em `testsprite_tests/`
- Reportar bugs com contexto suficiente para reprodução

**Alcance real, medido em 2026-07-16:** dos 81 arquivos `TC*.py`, cerca de 32 (39,5%) têm asserção real. Quarenta e cinco (56%) têm como única asserção uma tautologia — 42 repetem `assert current_url is not None`, que passa sempre; outros 20 não têm asserção nenhuma e 4 têm apenas `assert False`. O runner `run_all_v1.py` conecta 3 dos 81.

Isso não anula o papel. O TestSprite detectou 2 dos 3 bugs registrados em `fixes/bug_fix.md` e uma falha sua (TC007) gerou código real na v0.8.1. Mas define o que ele é: uma rede de malha grossa, não o guardião que a versão anterior deste documento afirmava. Último exercício em 2026-06-15.

---

## Claude Design — handoff visual

**Papel:** Fonte de protótipo e de design system, sob demanda. Não é papel contínuo.

Entregou o `.design-bundle/` em 2026-04-30: 23 arquivos, incluindo os tokens canônicos do Glyph DS (Midnight Indigo `#1A1F33`, Vanilla Cream `#F0E7D5`, accent `#E8B547`, tipografia Fraunces/Geist/Geist Mono) e 14 protótipos `.jsx`. Todo o track Glyph DS descende desse bundle.

Previsto como consulta condicional em `master:111` e `master:168` — "quando precisarmos", "se necessário". Está listado aqui porque é um papel real que produziu artefato vivo e estava ausente dos documentos de equipe até hoje.

---

## Garantias de qualidade — o que existe de fato

Esta seção existe porque a versão anterior deste documento prometia garantias que não existiam. O que segue foi verificado em 2026-07-16.

**Funciona:**

| Garantia | Alcance | Ressalva |
|---|---|---|
| Aprovação visual do César | Único gate que efetivamente segura fase | Manual, depende de disponibilidade dele |
| Verificação de runtime do César | Pega o que nenhum teste cobre | Não sistemática |
| Playwright dirigido pelo Claude | Valores reais, contagem de erros de console | Os scripts estão no `.gitignore` — não reproduzível por sessão futura |
| TestSprite | Crash, página em branco, regressão grosseira | 56% da suíte não pode falhar |
| `npx tsc --noEmit` | Tipos | Ritual manual. Não é gate de build, não há script no `package.json` |

**Não existe, apesar de já ter sido prometido em documento:**

- Nenhum mecanismo do tipo "nada vai para produção sem validação". Não há CI, não há hook, não há gate automático.
- `tests/unit/`, `tests/integration/`, `npm run test:unit`, `npm run test:integration` — nunca existiram em nenhum commit deste repositório.
- "Nunca avança sem TestSprite verde" (`master:112`) — violado duas vezes: v2b avançou com 10/15 e F5 com 8/15.

**Duas dívidas conhecidas:**

`next.config.ts` declara `typescript.ignoreBuildErrors: true`. Como `next build` é o único caminho de build (o Tauri o invoca via `beforeBuildCommand`), erro de tipo não impede build. O baseline tolerado hoje é de 3 erros TS2344 do Fabric v6 em `src/utils/ffmpeg/frameExporter.ts`, arrastados como "pré-existentes" desde a v0.8.0.

O princípio "não faça mock de comandos Tauri" (`CLAUDE.md`) está contradito pelo próprio código: o mock vive em produção (`useTauri.ts:19`, `ExportModal.tsx:61-65`), e a Fase 5 fechou por esse caminho.

---

## Protocolo de Comunicação entre Agentes

| Situação | Ação |
|---|---|
| Dúvida arquitetural | Decidir com base no plano da fase; se o plano não cobre, escalar para César |
| Conflito entre plano e código existente | Parar e reportar a César antes de continuar |
| Requisito novo ou mudança de escopo | César decide, Claude atualiza os planos na mesma sessão |
| Plano se contradiz internamente | Não escolher em silêncio. Reportar a contradição a César e pedir decisão |
| TestSprite encontra bug | Registrar em `fixes/bug_fix.md` |
| Claude entrega uma feature | Atualizar `fixes/patch_notes.md`; verificar contra os critérios de aceite do plano |
| Iteração visual fina necessária | Consultar Claude Design (`master:111`) |
| Papel sem evidência recente | Aplicar a regra de manutenção da tabela "Estado dos papéis" |

As duas primeiras linhas mudaram em 2026-07-16. Antes mandavam consultar o Antigravity e reportar a ele — rotas que apontavam para um papel vago e travariam o trabalho de quem as seguisse.

---

## Artefatos e Donos

| Arquivo | Dono | Propósito |
|---|---|---|
| `planos/product_specification.md` | Claude | Especificação do produto |
| `planos/tarefas.md` | Claude | Backlog e estado das fases |
| `planos/plano_implementacao_*.md` | Claude | Planos de fase/entrega |
| `planos/LEGADO-ANTIGRAVITY.md` | Histórico | Registro do papel encerrado. Não editar sem motivo factual |
| `fixes/patch_notes.md` | Claude | Histórico de mudanças |
| `fixes/bug_fix.md` | Claude + TestSprite | Registro de bugs e soluções |
| `testsprite_tests/` | TestSprite | Suíte de regressão |
| `.design-bundle/` | Claude Design | Handoff de design. Artefato de fornecedor, não editar |
| `src/` | Claude | Código de produção frontend |
| `src-tauri/` | Claude | Código de produção backend |

Cinco dos dezoito arquivos de `planos/` são assinados pelo Antigravity e não devem ser reescritos: são a única prova de autoria que existe, já que o git registra todos os 22 commits como sendo de César. Estão listados em `planos/LEGADO-ANTIGRAVITY.md`.

---

## Nota de sucessão (Claude / 2026-07-16)

Este documento foi reescrito por inteiro hoje, por determinação de César, no dia em que ele comunicou a saída do Antigravity. A versão anterior era de 2026-03-26 e nunca havia sido tocada: descrevia quatro papéis dos quais um estava vago, prometia comandos de teste que nunca existiram em nenhum commit, atribuía ao TestSprite a guarda da qualidade sem que existisse mecanismo para isso, e omitia o Claude Design, que havia entregue o design system inteiro. As rotas de escalação apontavam para o papel vago. A reescrita foi baseada em apuração com refutação adversarial de cada afirmação factual, e o que não pôde ser provado está declarado como não provado em vez de arredondado.
