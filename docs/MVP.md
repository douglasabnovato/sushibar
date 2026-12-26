# MVP — sushibar

> Criado em 02/11/2026. Revisto em 16/11/2026 (`docs/PLANO-DE-ACAO.md`, seção "Ciclo de 16/11/2026") e de novo às 12h23, com os alertas do Dependabot ligados (critério 9). Revisto em 18/11/2026: site no ar, página 404 em português e testes de teclado na página inicial, no Nosso espaço e no celular (#26, #28). Revisto em 25/11/2026: o critério 8 vale também a 320 px (#35, #38). Testado no Windows com Node 24 e no CI com Node 22. Não houve teste com pessoas nem em aparelho real.

**Nível:** Estudo (N1). Os critérios 5 e 7 não se aplicam e saem da conta.

**Resumo:** 10 de 10 aplicáveis atendidos

**Finalizado:** sim, desde 26/12/2026. O critério 9 ficou Parcial de 21/12 a 26/12/2026, por alertas do Dependabot já corrigidos na `main`. Os 10 critérios aplicáveis atendem com comando, data e resultado. O que segue com o responsável tem issue com `depende-do-responsavel`: fechar a issue do Pages, já ligado e publicado (#10), decidir se cardápio e WhatsApp seguem ilustrativos (#15), exigir o job `e2e` no ruleset (#24) e fechar a issue dos alertas do Dependabot, já ligados (#25).

## 1. Critérios: 10 de 10 aplicáveis atendidos

Evidência do CI: run [43799300472](https://github.com/douglasabnovato/sushibar/actions/runs/43799300472) do PR #23, jobs `raiz` (Vitest e build) e `e2e` (Playwright com axe), no commit `4a9b9e1`, em 16/11/2026: verdes, 15 testes do Vitest e 9 do Playwright passando, sem repetição. As correções da revisão independente vieram depois e passaram localmente (15 e 9 testes); o run do último commit do PR está no corpo do PR.

| # | Critério | Como verificar | Situação em 16/11/2026 | Evidência |
|---|---|---|---|---|
| 1 | Problema e público claros | Dá para explicar em uma frase | Atende | Seção 2: quem visita o site de um restaurante japonês quer achar um prato e o preço no celular |
| 2 | Hipótese a validar | Aposta escrita, com meta | Atende | Seção 2, com meta e "saberemos quando" ligado ao teste do critério 3 |
| 3 | Fluxo principal completo | Teste no navegador no CI | Atende | `npm run test:e2e`, 16/11/2026: 9 de 9 passam localmente e no job `e2e` do CI. O teste vai do menu ao cardápio, busca "salmão" (4 itens, com preço), busca sem resultado e troca de aba por seta e End (`e2e/fluxo.e2e.ts`). Em 18/11/2026: 12 de 12 localmente |
| 4 | Escopo enxuto | Seção "Fora do MVP" | Atende | Seção 3 |
| 5 | Medição de uso | — | Não se aplica (N1) | — |
| 6 | Falhas tratadas | Testes de falha, vazio e espera | Atende | `npm test`, 16/11/2026: 15 de 15 passam. Supabase ausente, com erro na consulta, fora do ar ou com tabela vazia usa o cardápio local (`tests/menu.test.ts` e `tests/menu-falha.test.ts`); busca sem resultado tem mensagem (`tests/busca-e-abas.test.ts`) e é conferida no navegador (`e2e/fluxo.e2e.ts`); rota inexistente devolve a página 404, que desde 18/11/2026 é em português, com o menu e o link para o cardápio, conferida no navegador (`e2e/fluxo.e2e.ts`). O site é estático: o cardápio vem no HTML, sem espera de rede na tela |
| 7 | Desempenho aceitável | — | Não se aplica (N1) | Site no ar desde 16/11/2026 (#10); em N1 não se mede |
| 8 | Acessibilidade básica | axe e teclado no teste do navegador | Atende | `npm run test:e2e`, 16/11/2026: axe (WCAG 2.0, 2.1 e 2.2 A e AA) sem violações nas 5 páginas, em largura de desktop, com o cardápio local; teclado: o 1º Tab mostra "Pular para o conteúdo", Enter leva ao conteúdo, foco visível com contorno de 3 px, setas e End nas abas. Em 18/11/2026, axe também na 404 e teclado na página inicial (3 atalhos de "Veja mais"), em Nosso espaço (link de reserva) e em 375 px (menu principal), com o contorno azul de 3 px do app. O app não tem tema escuro próprio: força o claro, e um teste confere que, com o sistema em modo escuro, a tela segue clara e sem violações. Em 25/11/2026, todos os testes rodam também a 320 x 640 px (projeto `celular-320`, Pixel 7), o menu pelo Tab inclusive. Antes de cada axe e no cardápio com as abas, 3 medidas reprovam a rolagem lateral, o elemento além da borda direita ou da esquerda e o conteúdo escondido dentro de uma caixa. Nada do site precisou mudar. Os defeitos injetados na R19 do #38 ficaram vermelhos. Run 45543368110 da `developer/sprint-2026-11-26` (commit `1e278b1`): `e2e` com 24 passed (12 testes x 2 projetos). A margem dos cards a 320 px (cerca de 4 px) é uma questão de tela, na #39 |
| 9 | Segurança e conformidade | `npm audit --omit=dev` e Dependabot | Atende | `gh api "repos/douglasabnovato/sushibar/dependabot/alerts?state=open&per_page=100"`, 26/12/2026: 0 abertos; o `vite` (nº 1, crítico, de desenvolvimento) foi corrigido na `main` em 26/12/2026. `npm audit --omit=dev --package-lock-only`, 26/12/2026: 0 vulnerabilidades. Busca por formatos de chave, token e senha na árvore e no histórico, 26/12/2026: nenhum segredo; nenhum `.env` versionado; só o `.env.example`. No CI, o padrão das permissões é só leitura; só o `deploy` recebe escrita. As variáveis do Supabase são públicas e ficam em Variables. O site não coleta dados |
| 10 | Entrega confiável | CI nos PRs e principal protegida | Atende | `gh api repos/douglasabnovato/sushibar/rules/branches/main`, 16/11/2026: `deletion`, `non_fast_forward`, `pull_request` e `required_status_checks` (`raiz`). Exigir também o `e2e` fica com o responsável (#24) |
| 11 | Testes dos fluxos críticos | Testes no CI, sem `skipped` | Atende | Run 43799300472: job `raiz` com 15 testes do Vitest e job `e2e` com 9 testes do Playwright, nenhum pulado. Em 18/11/2026: 15 do Vitest e 12 do Playwright localmente; o run do PR está no corpo do PR. Na `main`: run [44526345337](https://github.com/douglasabnovato/sushibar/actions/runs/44526345337) (19/11/2026, PR #34, `9d611c0`): `raiz`, `e2e` com 12 passed e `deploy` verdes; run [47833392146](https://github.com/douglasabnovato/sushibar/actions/runs/47833392146) (07/12/2026, PR #50, `9389d6e`): `raiz` com 15 do Vitest, `e2e` com 32 passed e `deploy` verdes |
| 12 | Documentação honesta | README com comandos conferidos | Atende | Comandos do README conferidos com o `package.json` em 16/11/2026 (`dev`, `build`, `test`, `test:e2e`); link publicado conferido: `curl -s -o /dev/null -w "%{http_code}" https://douglasabnovato.github.io/sushibar/` → 200, 18/11/2026. Em 12/12/2026: o início, `cardapio/`, `bebidas/` e `nossoespaco/` → 200 e um endereço que não existe → 404; o README tem 3 capturas atuais (início, cardápio com a busca a 375 px e a 404), no lugar da "versão 1" (#36) |

**Revisão de 16/11/2026.** O resumo anterior dizia 10 de 10, mas 4 "Atende" não tinham a evidência da régua: 2 (sem "saberemos quando"), 3 (sem teste no navegador no CI), 8 (axe manual de 02/11) e 9 (sem comando do audit). Contagem real antes deste ciclo: 6 de 10.

## 2. Problema e hipótese

**Problema e público.** Quem visita o site de um restaurante japonês quer achar um prato e o preço no celular, também pelo teclado. Para o autor, é um estudo de Next.js com exportação estática.

**Hipótese.** Acreditamos que a busca e as abas com setas deixam achar o preço de um prato em até 2 ações (2 cliques, ou digitar parte do nome). Meta: o preço aparece sem passar por mais de uma tela depois do início. Saberemos quando o teste do navegador, no CI, achar o preço de "salmão" pela busca e trocar de categoria pelo teclado, sem violação do axe. Em N1 não há medição com pessoas.

## 3. Fora do MVP

Pedido e pagamento; medição de uso; os preços e o WhatsApp são ilustrativos (#15).

## 4. Ciclos

- **02/11:** retira a página padrão `/help` e a rota de exemplo `api/test`, corrige `clipPath`, ajusta a hierarquia de títulos e atualiza dependências.
- **03/11:** busca no cardápio, setas nas abas, contraste no modo escuro do sistema, remoção dos dados da Target e CI na `developer`.
- **10/11:** workflow único com publicação no Pages só na `main`; critério 10 com o ruleset `principal-protegida`.
- **16/11, 12h23:** o responsável ligou os alertas do Dependabot; o critério 9 passou de "Parcial" (API 403, #25) a "Atende", com 0 alertas abertos e 0 no audit de produção. Resumo: 9 → 10 de 10.
- **16/11:** teste Playwright do fluxo com axe nas 5 páginas e job `e2e` no CI; link "Pular para o conteúdo" e foco visível; dependências de produção em patch e minor; publicação travada pela variável `PAGES_VIA_ACTIONS` até o Pages ser ligado.
- **16/11, 15h24:** com o Pages ligado e a variável `PAGES_VIA_ACTIONS` criada, o job `deploy` publicou o site (run 43928206341).
- **18/11:** página 404 em português com o menu (#26) e testes de teclado na página inicial, no Nosso espaço e no celular (#28); README e MVP com o site no ar. Resumo segue 10 de 10.
- **25/11:** o critério 8 também a 320 px, com as 3 medidas de corte e o menu pelo Tab (#38, run 45543368110, 24 passed); a margem dos cards ficou na #39. Resumo segue 10 de 10.
- **12/12:** README com as telas atuais do site (início, cardápio com a busca a 375 px e a 404) e o estado da `main` depois dos PRs #34 (19/11, run 44526345337) e #50 (07/12, run 47833392146); site 200 e 0 alertas abertos (#36). Resumo segue 10 de 10.
- **26/12 (na branch, fora da `main`):** visual novo, a Esteira, nas 5 páginas e na 404, sem tirar seção. `npx vitest run`: 19 de 19. `npx playwright test`: 42 de 42 (21 a 1280 px e 21 a 320 px), com testes novos da faixa de preço em texto, dos alvos de 44 px, do movimento reduzido e da página atual no menu. Local, com pacotes um pouco mais antigos que os do lock; falta o CI. Os textos das 3 fotos de Nosso espaço passaram a dizer o que elas mostram. Resumo não muda.
- **26/12, depois do PR #55 (na branch):** a legenda das faixas vem antes dos pratos em Cardápio, Bebidas e Todos os produtos; o prato de R$ 20 a R$ 40 tem anel duplo; as fotos do sunomono e do combo saíram dos dados das páginas. Resumo não muda.
- **26/12:** o `vite` (nº 1, crítico, de desenvolvimento) foi corrigido na `main`; 0 abertos. Critério 9: Parcial → Atende. Resumo: 9 → 10 de 10; Finalizado: não → sim.
