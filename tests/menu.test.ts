/* Testes da fonte do cardápio: local por padrão, conversão das linhas do Supabase, filtros e preço */
import { describe, it, expect, vi } from "vitest";
import { byCategory, featured, fromRows, loadMenu } from "../lib/menu";
import { brl, whatsappLink } from "../lib/site";

describe("cardápio", () => {
  it("sem variáveis do Supabase usa o cardápio local", async () => {
    const menu = await loadMenu({});
    expect(menu.source).toBe("local");
    expect(menu.categories.map((c) => c.title)).toContain("Bebidas");
  });

  it("converte linhas do Supabase, descarta itens sem preço e avisa quais (#61)", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const menu = fromRows([{ id: 9, title: "Entradas" }], [
      { id: 1, title: "Gyoza", price: 20, category_id: 9, main_image: "https://x.supabase.co/a.jpg" },
      { id: 2, title: "NaN", price: Number.NaN, category_id: 9 },
      { id: 3, title: "Nulo", price: null, category_id: 9 },
      { id: 4, title: "Vazio", price: "", category_id: 9 },
      { id: 5, title: "Espaço", price: " ", category_id: 9 },
      { id: 6, title: "Ausente", category_id: 9 } as never,
      { id: 7, title: "Texto", price: "18.90", category_id: 9 },
      { id: 8, title: "Cortesia", price: 0, category_id: 9 },
    ]);
    expect(warn).toHaveBeenCalledExactlyOnceWith("Pratos descartados por falta de nome ou de preço: NaN, Nulo, Vazio, Espaço, Ausente.");
    warn.mockRestore();
    expect(menu.items.map((i) => [i.title, i.price])).toEqual([["Gyoza", 20], ["Texto", 18.9], ["Cortesia", 0]]);
    expect(menu.items[0]).toMatchObject({ categoryId: 9, description: "", image: "https://x.supabase.co/a.jpg" });
  });

  it("filtra por categoria e limita destaques a 4", async () => {
    const menu = await loadMenu({});
    expect(byCategory(menu, 4).every((i) => i.categoryId === 4)).toBe(true);
    expect(featured(menu).length).toBeLessThanOrEqual(4);
  });

  it("formata preço e monta o link de reserva", () => {
    expect(brl(18.9).replace(/\s/g, " ")).toBe("R$ 18,90");
    expect(new URL(whatsappLink("Reserva p/ 4 & bolo")).searchParams.get("text")).toBe("Reserva p/ 4 & bolo");
  });
});
/* Fim de menu.test.ts */
