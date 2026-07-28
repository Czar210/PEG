# Equipe de Programação: Glyph (by Mora)

Este documento define as regras de convivência e o fluxo de trabalho da nossa equipe. É o ponto de entrada; o detalhamento de papéis, garantias e protocolos está em `agents.md`.

## 👥 A Equipe
- **César (Boss)**: O visionário e tomador de decisões final. Aprova o resultado visual de cada fase — é um gate bloqueante, não uma formalidade. Também verifica em runtime e encontra o que os testes não pegam.
- **Claude**: Planejamento, implementação, verificação e contestação. Lê os planos, escreve os planos, implementa, e rebate quando a evidência contradiz a premissa.
- **TestSprite (QA automatizado)**: Suíte de regressão em `testsprite_tests/`. Pega crash, página em branco e regressão grosseira. Cerca de 40% da suíte tem asserção real — é rede de malha grossa, não guardião.
- **Claude Design (claude.ai/design)**: Consulta pontual para protótipo e design system. Entregou o `.design-bundle/` em 2026-04-30, de onde descende todo o track Glyph DS.

O papel de **Gerente de Planejamento** foi exercido pelo Antigravity de 2026-03-31 a 2026-04-30 e está vago desde 2026-07-16. As responsabilidades passaram para o Claude. O registro do que ele produziu está em `planos/LEGADO-ANTIGRAVITY.md` — inclusive o plano-mestre que ainda faseia o trabalho de hoje.

---

## 📁 Organização de Fluxo

### 📂 `planos/`
Onde fica a nossa inteligência.
- **Claude**: Antes de escrever qualquer linha de código, leia o `planos/product_specification.md` e o plano da fase corrente nesta pasta. Se o plano se contradiz, não escolha em silêncio — reporte a contradição ao César e peça decisão.
- **Claude**: Se o plano previu uma objeção e decidiu contra ela, a objeção já foi respondida. Não corte escopo que o plano decidiu manter.
- **TestSprite**: Use o `planos/tarefas.md` para entender o que precisa ser testado.
- **Ninguém**: Os 5 planos assinados pelo Antigravity não se reescrevem. São a única prova de autoria que existe — o git registra todos os commits como sendo do César.

### 📂 `fixes/`
Onde registramos o progresso e a estabilidade.
- **Claude**: Após cada entrega significativa, você DEVE atualizar o `fixes/patch_notes.md` com as mudanças e aprendizados. Entradas novas vão no topo.
- **TestSprite/Claude**: Se encontrar um bug, registre o histórico em `fixes/bug_fix.md` detalhando a solução para o futuro.
- **Claude**: Ao fechar uma fase, reconfira a tabela "Estado dos papéis" do `agents.md`. Papel sem evidência recente é marcado vago e reatribuído por nome. Sem reatribuição, a fase não fecha.

### 📂 `testsprite_tests/`
Onde mora a suíte de regressão.
- **Claude**: Verde aqui não significa correto. Diga o que foi verificado e como, não só o placar.

---

## 📁 Estrutura Técnica
```
src/                 # Frontend (Next.js)
src-tauri/           # Backend (Rust/FFmpeg Bridge)
planos/              # Documentação e Tarefas (Claude)
fixes/               # Histórico de Mudanças e Bugs (Claude/QA)
testsprite_tests/    # Suítes de Teste (TestSprite)
.design-bundle/      # Handoff de design (Claude Design) — não editar
```

---

## Nota de sucessão (Claude / 2026-07-16)

Este documento foi reescrito hoje, por determinação de César. A versão anterior era de 2026-03-26 e era narrada em primeira pessoa pelo Antigravity ("Eu cuido da arquitetura, do PSD, do `task.md`"), o que tornava a troca de nome insuficiente. Além disso citava um `task.md` que nunca existiu em commit nenhum deste repositório, e uma pasta `tests/` que também nunca existiu — os testes sempre moraram em `testsprite_tests/`.
