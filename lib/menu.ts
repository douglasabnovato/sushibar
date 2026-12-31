/* Fonte do cardápio: Supabase quando configurado (NEXT_PUBLIC_SUPABASE_URL/ANON_KEY); senão, ou em caso de erro, o cardápio local */
import { createClient } from "@supabase/supabase-js";
import { categories as localCategories, items as localItems, type Category, type MenuItem } from "../data/menu";

export type Menu = { categories: Category[]; items: MenuItem[]; source: "supabase" | "local" };

type Row = { id: number; title: string; description?: string | null; price: number | string | null; main_image?: string | null; category_id: number; featured?: boolean | null };

/* Preço da linha: número ou texto numérico ("18.90"). Nulo, vazio ou ausente não é zero: é prato sem preço (#61) */
const priceOf = (value: unknown) => (typeof value === "number" || (typeof value === "string" && value.trim() !== "") ? Number(value) : Number.NaN);

/* Converte as linhas do Supabase no formato do app; descarta itens sem nome ou sem preço e avisa quais no log do build */
export function fromRows(cats: { id: number; title: string }[], rows: Row[]): Menu {
  const valid = rows.filter((r) => r && Number.isFinite(priceOf(r.price)) && r.title);
  const dropped = rows.filter((r) => !valid.includes(r)).map((r) => r?.title || `id ${r?.id ?? "desconhecido"}`);
  if (dropped.length) console.warn(`Pratos descartados por falta de nome ou de preço: ${dropped.join(", ")}.`);
  const items = valid
    .map((r) => ({ id: r.id, categoryId: r.category_id, title: r.title, description: r.description ?? "", price: priceOf(r.price), image: r.main_image || undefined, featured: Boolean(r.featured) }));
  return { categories: cats.map((c) => ({ id: c.id, title: c.title })), items, source: "supabase" };
}

/* Carrega o cardápio para as páginas (build estático) */
export async function loadMenu(env: Record<string, string | undefined> = process.env): Promise<Menu> {
  const url = env.NEXT_PUBLIC_SUPABASE_URL;
  const key = env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (url && key) {
    try {
      const supabase = createClient(url, key);
      const [cats, rows] = await Promise.all([supabase.from("categories").select("id,title"), supabase.from("products").select("*")]);
      if (!cats.error && !rows.error && cats.data?.length) {
        const menu = fromRows(cats.data, (rows.data ?? []) as Row[]);
        if (menu.items.length) return menu;
        /* Com RLS ligado e sem política de leitura, o Supabase devolve lista vazia, sem erro (#60) */
        console.warn(rows.data?.length
          ? "Nenhum prato do Supabase tem nome e preço; usando o cardápio local."
          : "A tabela de pratos (products) veio vazia; usando o cardápio local. Confira a política de leitura (RLS) no Supabase.");
      } else {
        console.warn("Supabase indisponível; usando o cardápio local.");
      }
    } catch {
      console.warn("Falha ao ler o Supabase; usando o cardápio local.");
    }
  }
  return { categories: localCategories, items: localItems, source: "local" };
}

/* Itens de uma categoria */
export const byCategory = (menu: Menu, categoryId: number) => menu.items.filter((i) => i.categoryId === categoryId);

/* Destaques para a página inicial (até 4) */
export const featured = (menu: Menu) => {
  const list = menu.items.filter((i) => i.featured);
  return (list.length ? list : menu.items).slice(0, 4);
};
/* Tira acentos e caixa para comparar textos ("Guioza" acha "guiozá") */
export const normalize = (text: string) => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

/* A palavra da busca é uma palavra do nome da categoria, no singular ou no plural ("bebida" acha "Bebidas") (#59) */
const inCategory = (category: string, term: string) => {
  const singular = (word: string) => word.replace(/s$/, "");
  return category.split(/\s+/).some((word) => singular(word) === singular(term));
};

/* Busca no cardápio inteiro por nome, descrição ou categoria; com menos de 2 letras, não busca */
export const searchItems = (menu: Menu, query: string) => {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  if (terms.join("").length < 2) return [];
  const categories = new Map(menu.categories.map((c) => [c.id, normalize(c.title)]));
  return menu.items.filter((i) => {
    const text = normalize(`${i.title} ${i.description}`);
    const category = categories.get(i.categoryId) ?? "";
    return terms.every((t) => text.includes(t) || inCategory(category, t));
  });
};

/* Texto do resultado da busca, lido pelo leitor de tela */
export const searchSummary = (count: number, query: string) =>
  count === 0 ? `Nenhum item encontrado para "${query.trim()}".` : `${count} ${count === 1 ? "item encontrado" : "itens encontrados"}.`;
/* Fim de menu.ts */
