# Sushibar

Site de um restaurante japonês, feito primeiro para o celular: cardápio por categoria com busca, bebidas e a página "Nosso espaço".

**Veja no ar:** [douglasabnovato.github.io/sushibar](https://douglasabnovato.github.io/sushibar/)

<p align="center" style="display: flex; align-items: flex-start; justify-content: center;">
  <img alt="Página inicial a 1280 px: menu Início, Cardápio, Bebidas e Nosso espaço no topo, o botão Ver cardápio e os 4 destaques em pratos numa esteira, com preço e faixa de preço" src="./.github/tela-inicio-1280.jpg" width="480">
  <img alt="Cardápio a 375 px com a busca: o campo Buscar no cardápio com salmão, a frase 4 itens encontrados e os pratos do Niguiri de salmão e do Uramaki Filadélfia na esteira, com preço" src="./.github/tela-cardapio-busca-375.jpg" width="200">
  <img alt="Página 404 em português a 1280 px: menu no topo, título Página não encontrada, a frase do erro 404 e os links Ver o cardápio e Voltar ao início" src="./.github/tela-404-1280.jpg" width="480">
</p>

<p align="center"><em>Capturas do build local de 26/12/2026.</em></p>

> **Site de demonstração.** O restaurante, os preços e as reservas são de exemplo. O botão do WhatsApp abre o seu aplicativo com a mensagem pronta, sem número: nenhuma reserva é feita.

## O que ele faz

- Mostra o cardápio por categoria, com um desenho de cada prato e o preço. A cor do prato mostra a faixa de preço, que também vem escrita.
- Busca um prato pelo nome e diz quantos itens achou.
- Funciona pelo teclado e com leitor de tela, com atalho para pular ao conteúdo.
- Monta o cardápio na hora do build: do arquivo `data/menu.ts` ou, se configurado, do Supabase.

## Como rodar

Você precisa do Git e do Node 22.12 ou mais novo, dentro do 22, que vem com o npm 10. Com outro npm, a instalação para com `EBADENGINE` ([#44](https://github.com/douglasabnovato/sushibar/issues/44) explica o motivo).

```bash
git clone https://github.com/douglasabnovato/sushibar.git
cd sushibar
npm ci
npm run dev
```

Abra http://localhost:3000. O servidor só atende este computador; quem está na mesma rede não o vê. Para parar, use Ctrl+C.

## Como testar

```bash
npm test
npx playwright install chromium
npm run test:e2e
```

O segundo comando baixa o navegador e só é preciso uma vez. O terceiro monta o site antes de testar. Os mesmos testes rodam no [CI](https://github.com/douglasabnovato/sushibar/actions/workflows/ci.yml).

## De onde vem o cardápio

- Sem configuração: `data/menu.ts` (itens e preços ilustrativos — edite com os reais).
- Com Supabase: copie `.env.example` para `.env.local` e preencha `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY`. Tabelas: `categories (id, title)` e `products (id, title, description, price, main_image, category_id, featured)`. O cardápio é lido no build: depois de alterar o Supabase, rode o workflow de novo (Actions → CI → Run workflow). Se o Supabase falhar no build, o site usa o cardápio local.
- WhatsApp de reservas e aviso de demonstração: `lib/site.ts`.

## Tecnologias

Next.js 16 com exportação estática, React 19, Tailwind CSS 4 e Supabase opcional. Testes com Vitest, Playwright e axe. O site fica no GitHub Pages.

## O que aprendi

> Proposta de 01/11/2026, escrita a partir do código e das dependências. Ajuste com a sua experiência.

- Exportar um site estático com Next.js e Pages Router.
- Ler o cardápio no build, com Supabase opcional e reserva local.
- Tratar falha externa sem derrubar o build.
- Testar a montagem do cardápio com Vitest.

## Próximos passos

- [#15](https://github.com/douglasabnovato/sushibar/issues/15) Decidir se o cardápio e o WhatsApp continuam de exemplo.
- [#24](https://github.com/douglasabnovato/sushibar/issues/24) Exigir também o teste no navegador antes de publicar.
- [#46](https://github.com/douglasabnovato/sushibar/issues/46) Rever a trava do npm 10 antes de abril de 2027.

## Documentação

| Documento | O que tem |
|---|---|
| [MVP.md](docs/MVP.md) | Os critérios do projeto, com a prova de cada um |
| [ARQUITETURA.md](docs/ARQUITETURA.md) | Estrutura e decisões |
| [DEPLOY.md](docs/DEPLOY.md) | Como o site é publicado |
| [PLANO-DE-ACAO.md](docs/PLANO-DE-ACAO.md) | O plano de cada ciclo |
| [HISTORICO.md](docs/HISTORICO.md) | O que já foi feito |

---

Feito por [@douglasabnovato](https://github.com/douglasabnovato), a partir de um [layout no Figma](https://www.figma.com/file/UiLvyL3UxGZt15t0IDcP80/Sushibar?node-id=0%3A1&t=zffdeG1GjpNHWrwe-0).
