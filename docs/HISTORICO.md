# Histórico

Seções que estavam no README até 25/12/2026, como foram escritas. O estado de hoje está em [MVP.md](MVP.md).

## Publicação

- No ar: https://douglasabnovato.github.io/sushibar/ responde 200 em 12/12/2026 (`curl -s -o /dev/null -w "%{http_code}"`); `cardapio/`, `bebidas/` e `nossoespaco/` também 200, e um endereço que não existe dá 404 com a página em português. Última publicação pelo job `deploy` do run [47833392146](https://github.com/douglasabnovato/sushibar/actions/runs/47833392146), na `main`, em 07/12/2026; a primeira foi o run [43928206341](https://github.com/douglasabnovato/sushibar/actions/runs/43928206341), em 16/11/2026.
- Hospedagem: GitHub Pages (gratuito), com a fonte "GitHub Actions" (`gh api repos/douglasabnovato/sushibar/pages` → `build_type: workflow`, 12/12/2026). Publica a cada push na `main`, com a variável `PAGES_VIA_ACTIONS=true`.
- Passo a passo: [docs/DEPLOY.md](DEPLOY.md)

## Estado e próximos passos (19/11/2026 e 07/12/2026 na `main`, conferido em 12/12/2026)

Site no ar: `douglasabnovato.github.io/sushibar/` responde 200 em 12/12/2026. A sprint de 19/11/2026 entrou na `main` pelo PR [#34](https://github.com/douglasabnovato/sushibar/pull/34) (`9d611c0`, run [44526345337](https://github.com/douglasabnovato/sushibar/actions/runs/44526345337) verde, com `deploy`), e a de 03/12/2026 pelo PR [#50](https://github.com/douglasabnovato/sushibar/pull/50) em 07/12/2026 (`9389d6e`, run [47833392146](https://github.com/douglasabnovato/sushibar/actions/runs/47833392146): `raiz` com 15 do Vitest, `e2e` com 32 do Playwright e `deploy`, todos verdes).

**O que foi feito**
- Sprint de 03/12/2026 (PR #50): TypeScript 7.0 (#43) e Tailwind 4.3 sem mudar as telas (#47), que fecharam a #27; o lock sempre gerado pelo npm 10 da CI (#45); placeholder da busca com contraste de 7:1 (#49); cards do cardápio a 12 px da borda (#42).
- Sprint de 19/11/2026 (PR #34): página 404 em português, com o menu e links para o cardápio e o início ([#26](https://github.com/douglasabnovato/sushibar/issues/26)); testes de teclado na página inicial, no Nosso espaço e no celular ([#28](https://github.com/douglasabnovato/sushibar/issues/28)). As duas issues fecharam.
- Teste no navegador (Playwright) do fluxo principal, com axe nas 5 páginas e teste de teclado, no job `e2e` do CI; link "Pular para o conteúdo" e foco visível; testes de falha do Supabase; 12 arquivos sem uso removidos; dependências de produção em patch e minor; publicação travada por variável até o Pages ser ligado ([#23](https://github.com/douglasabnovato/sushibar/pull/23)).
- `main` protegida pelo ruleset `principal-protegida` e workflow único com publicação no Pages só na `main` ([#20](https://github.com/douglasabnovato/sushibar/pull/20)).
- Busca no cardápio, setas nas abas e contraste corrigido no modo escuro do sistema ([#16](https://github.com/douglasabnovato/sushibar/pull/16)).
- Código antigo sem uso removido, incluindo `helpers/translator.ts` ([#7](https://github.com/douglasabnovato/sushibar/pull/7), [#16](https://github.com/douglasabnovato/sushibar/pull/16)).
- MVP de estudo registrado ([#8](https://github.com/douglasabnovato/sushibar/pull/8)).

**O que queremos fazer** (só issues abertas em 12/12/2026)
- [#36](https://github.com/douglasabnovato/sushibar/issues/36) Este README com as telas atuais e o estado da `main`.
- [#46](https://github.com/douglasabnovato/sushibar/issues/46) Rever a trava do npm 10 antes do fim do Node 22 (30/04/2027).
- [#44](https://github.com/douglasabnovato/sushibar/issues/44) Fixar a versão do npm que gera o lock: a trava está na `main` (PR #45).
- [#10](https://github.com/douglasabnovato/sushibar/issues/10) Pages: ligado e publicado desde 16/11/2026; fechar a issue é do responsável.
- [#24](https://github.com/douglasabnovato/sushibar/issues/24) Exigir o job `e2e` no ruleset da `main` (responsável).
- [#25](https://github.com/douglasabnovato/sushibar/issues/25) Alertas do Dependabot: ligados desde 16/11/2026, com 0 abertos em 12/12/2026; fechá-la é do responsável.
- [#15](https://github.com/douglasabnovato/sushibar/issues/15) Decidir se cardápio e WhatsApp continuam ilustrativos (responsável).

**Onde está a documentação**
- Estado e critérios: [docs/MVP.md](MVP.md).
- Plano do ciclo: [docs/PLANO-DE-ACAO.md](PLANO-DE-ACAO.md), seção "Ciclo de 16/11/2026".
- Publicação: [docs/DEPLOY.md](DEPLOY.md).
- Arquitetura e decisões: [docs/ARQUITETURA.md](ARQUITETURA.md).

## Qualidade (18/11/2026)

| Medida | Resultado |
|---|---|
| `npm test` | 15 de 15 testes passam |
| `npm run test:e2e` | 12 de 12 passam: fluxo do cardápio, axe (WCAG A e AA) sem violações nas 5 páginas e na 404, teclado (cardápio, página inicial, Nosso espaço e celular de 375 px) e sistema em modo escuro (o app não tem tema escuro próprio: força o claro) |
| `npm audit --omit=dev` | 0 vulnerabilidades |
| Lighthouse | Não medido: em N1, o critério não se aplica |

Detalhes em [docs/MVP.md](MVP.md), [docs/ANALISE.md](ANALISE.md) e [docs/ARQUITETURA.md](ARQUITETURA.md).
