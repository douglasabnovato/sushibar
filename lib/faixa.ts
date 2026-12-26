/* Faixa de preço do prato. A cor vem do CSS (faixa-1 a faixa-3), e o rótulo sai sempre em texto: a cor nunca é a única pista (WCAG 1.4.1) */
export type Faixa = { id: 1 | 2 | 3; rotulo: string };

export const FAIXAS: readonly Faixa[] = [
  { id: 1, rotulo: "até R$ 20" },
  { id: 2, rotulo: "de R$ 20 a R$ 40" },
  { id: 3, rotulo: "acima de R$ 40" },
];

/* R$ 20 exatos ficam em "até R$ 20", e R$ 40 exatos em "de R$ 20 a R$ 40" */
export const faixaDePreco = (preco: number): Faixa => FAIXAS[preco <= 20 ? 0 : preco <= 40 ? 1 : 2];
/* Fim de faixa.ts */
