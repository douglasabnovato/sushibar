/* Faixa de preço do prato e desenho de cada item do cardápio local */
import { describe, expect, it } from "vitest";
import { items } from "../data/menu";
import { faixaDePreco } from "../lib/faixa";

describe("faixa de preço", () => {
  it("separa nos limites de R$ 20 e R$ 40", () => {
    expect([0, 20, 20.01, 40, 40.01].map((p) => faixaDePreco(p).rotulo)).toEqual(["até R$ 20", "até R$ 20", "de R$ 20 a R$ 40", "de R$ 20 a R$ 40", "acima de R$ 40"]);
  });
  it("todo item do cardápio local tem um desenho próprio", () => {
    const nomes = items.map((i) => i.drawing);
    expect(nomes).not.toContain(undefined);
    expect(new Set(nomes).size).toBe(items.length);
  });
});
/* Fim de faixa.test.ts */
