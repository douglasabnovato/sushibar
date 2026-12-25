> **Projeto de estudo (N1).** Estado conferido em 21/12/2026: 9 de 10 critérios aplicáveis atendidos, com teste no navegador e axe no CI; MVP não finalizado. Em 21/12/2026, o critério 9 voltou a Parcial: 1 alerta aberto do Dependabot sem decisão (1 de desenvolvimento; 1 crítico). O site está no ar em https://douglasabnovato.github.io/sushibar/ (HTTP 200 em 12/12/2026). Detalhes em [docs/MVP.md](docs/MVP.md) e plano do ciclo em [docs/PLANO-DE-ACAO.md](docs/PLANO-DE-ACAO.md).

<h4 align="center">
	🍣 Sushibar 🚀
</h4>

<p align="center" style="display: flex; align-items: flex-start; justify-content: center;">
  <img alt="Página inicial a 1280 px: menu Início, Cardápio, Bebidas e Nosso espaço no topo e a foto de destaque de um niguiri de salmão preso entre hashis" src="./.github/tela-inicio-1280.jpg" width="480">
  <img alt="Cardápio a 375 px com a busca: o campo Buscar no cardápio com salmão, a frase 4 itens encontrados e os cards do Niguiri de salmão, Uramaki Filadélfia e Temaki de salmão com preço" src="./.github/tela-cardapio-busca-375.jpg" width="200">
  <img alt="Página 404 em português a 1280 px: menu no topo, título Página não encontrada, a frase do erro 404 e os links Ver o cardápio e Voltar ao início" src="./.github/tela-404-1280.jpg" width="480">
</p>

<p align="center"><em>Capturas do site publicado em 12/12/2026.</em></p>

Site mobile-first de um restaurante japonês: destaques, cardápio por categoria com busca, bebidas e a página "Nosso espaço" com reserva pelo WhatsApp. Layout no [Figma](https://www.figma.com/file/UiLvyL3UxGZt15t0IDcP80/Sushibar?node-id=0%3A1&t=zffdeG1GjpNHWrwe-0).

## 🧠 O que aprendi

> Proposta de 01/11/2026, escrita a partir do código e das dependências. Ajuste com a sua experiência.

- Exportar um site estático com Next.js e Pages Router.
- Ler o cardápio no build, com Supabase opcional e reserva local.
- Tratar falha externa sem derrubar o build.
- Testar a montagem do cardápio com Vitest.

## Publicação

- No ar: https://douglasabnovato.github.io/sushibar/ responde 200 em 12/12/2026 (`curl -s -o /dev/null -w "%{http_code}"`); `cardapio/`, `bebidas/` e `nossoespaco/` também 200, e um endereço que não existe dá 404 com a página em português. Última publicação pelo job `deploy` do run [47833392146](https://github.com/douglasabnovato/sushibar/actions/runs/47833392146), na `main`, em 07/12/2026; a primeira foi o run [43928206341](https://github.com/douglasabnovato/sushibar/actions/runs/43928206341), em 16/11/2026.
- Hospedagem: GitHub Pages (gratuito), com a fonte "GitHub Actions" (`gh api repos/douglasabnovato/sushibar/pages` → `build_type: workflow`, 12/12/2026). Publica a cada push na `main`, com a variável `PAGES_VIA_ACTIONS=true`.
- Passo a passo: [docs/DEPLOY.md](docs/DEPLOY.md)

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
- Estado e critérios: [docs/MVP.md](docs/MVP.md).
- Plano do ciclo: [docs/PLANO-DE-ACAO.md](docs/PLANO-DE-ACAO.md), seção "Ciclo de 16/11/2026".
- Publicação: [docs/DEPLOY.md](docs/DEPLOY.md).
- Arquitetura e decisões: [docs/ARQUITETURA.md](docs/ARQUITETURA.md).

## Stack

Next.js 16 (Pages Router, exportação estática) · React 19 · Tailwind CSS 4 (tema em `styles/globals.css`) · Supabase (opcional)

## Como executar

Use o npm 10.9 ou mais novo dentro do 10, que vem com o Node 22.10 ou mais novo, como na CI. Um Node 22 mais antigo traz o npm 10.8, e o Node 24 traz o npm 11. Com outro npm, o `npm install` para com `EBADENGINE`: o `.npmrc` liga o `engine-strict`, para o lock ser sempre gerado pelo mesmo npm ([#44](https://github.com/douglasabnovato/sushibar/issues/44); prazo da trava na [#46](https://github.com/douglasabnovato/sushibar/issues/46)).

```bash
npm install
npm run dev     # http://localhost:3000
npm test        # 15 testes (Vitest)
npm run build   # gera out/ (site estático publicado em /sushibar)
npx playwright install chromium   # uma vez, antes do teste no navegador
npm run test:e2e                  # 32 testes no navegador (Playwright + axe), na mesa e a 320 px, servindo out/ em http://localhost:4317/sushibar/
```

## De onde vem o cardápio

- Sem configuração: `data/menu.ts` (itens e preços ilustrativos — edite com os reais).
- Com Supabase: copie `.env.example` para `.env.local` e preencha `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY`. Tabelas: `categories (id, title)` e `products (id, title, description, price, main_image, category_id, featured)`. O cardápio é lido no build: depois de alterar o Supabase, rode o workflow de novo (Actions → CI → Run workflow). Se o Supabase falhar no build, o site usa o cardápio local.
- WhatsApp de reservas e aviso de demonstração: `lib/site.ts`.

## Qualidade (18/11/2026)

| Medida | Resultado |
|---|---|
| `npm test` | 15 de 15 testes passam |
| `npm run test:e2e` | 12 de 12 passam: fluxo do cardápio, axe (WCAG A e AA) sem violações nas 5 páginas e na 404, teclado (cardápio, página inicial, Nosso espaço e celular de 375 px) e sistema em modo escuro (o app não tem tema escuro próprio: força o claro) |
| `npm audit --omit=dev` | 0 vulnerabilidades |
| Lighthouse | Não medido: em N1, o critério não se aplica |

Detalhes em [docs/MVP.md](docs/MVP.md), [docs/ANALISE.md](docs/ANALISE.md) e [docs/ARQUITETURA.md](docs/ARQUITETURA.md).

## Publicação gratuita

GitHub Pages: o site é exportado como HTML estático (`output: 'export'` em `next.config.js`) e publicado pelo workflow `.github/workflows/ci.yml` (job `deploy`, só na `main` e só com a variável `PAGES_VIA_ACTIONS=true`). O Pages está ligado desde 16/11/2026 (#10). Se usar Supabase, cadastre as duas variáveis em Settings → Secrets and variables → Actions → **Variables**. Se o nome do repositório mudar, ajuste `repoBasePath` em `next.config.js`. Passo a passo em [docs/DEPLOY.md](docs/DEPLOY.md).
