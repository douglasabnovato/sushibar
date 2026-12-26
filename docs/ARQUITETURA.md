# Arquitetura — Sushibar

```mermaid
flowchart LR
  B([Cliente]) --> V[GitHub Pages - HTML estático exportado no build]
  V -. build no GitHub Actions .-> S[(Supabase opcional)]
  V --> L[(data/menu.ts - cardápio local)]
  B -->|reserva| W[WhatsApp]
```

```mermaid
flowchart TB
  pages[pages/index, cardapio, bebidas, produtos, nossoespaco] --> lib[lib/menu.ts - loadMenu, byCategory, featured]
  lib --> sup[(Supabase)] & local[(data/menu.ts)]
  pages --> CategoryMenu --> ProductOptionSelected & ProductItem --> ProductBox --> ProductImage --> Desenhos
  ProductBox & PriceLegend --> faixa[lib/faixa.ts - faixa de preço]
  pages --> Header & SpecialOffers & SeeMore
```

## ADRs

| # | Decisão | Motivo | Alternativa |
|---|---|---|---|
| ADR-01 | Manter Pages Router, subir para Next 16 | Menor mudança; o App Router não traria ganho aqui | Migrar para App Router |
| ADR-02 | Supabase opcional com fallback local | O site nunca fica fora do ar por falta de banco | Supabase obrigatório |
| ADR-03 | Remover dados raspados da Target | Não são do projeto e quebravam o build | Mover para fora de pages/ |
| ADR-04 | Sem nota de avaliação nos cards | Não havia avaliações reais | Integrar avaliações do Google |
| ADR-05 | Um desenho em SVG por item (`drawing` em `data/menu.ts`); sem ele, a foto do Supabase; sem foto, a inicial | 9 dos 11 itens não tinham foto, e as 2 que havia eram pequenas | Fotos de banco de imagens |
| ADR-06 | A cor do prato marca a faixa de preço, e a faixa vem escrita em cada item | A cor sozinha não chega a todos (WCAG 1.4.1) | Só a cor com legenda |
