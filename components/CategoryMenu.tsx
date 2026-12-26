/* Cardápio com busca e abas por categoria (usado em /cardapio e /bebidas) */
import { useState, type KeyboardEvent } from "react";
import type { Menu } from "../lib/menu";
import { byCategory, searchItems, searchSummary } from "../lib/menu";
import { nextTabIndex } from "../lib/tabs";
import PriceLegend from "./PriceLegend";
import ProductItem from "./ProductItem";
import ProductOptionSelected from "./ProductOptionSelected";

const tabId = (categoryId: number) => `aba-categoria-${categoryId}`;

export default function CategoryMenu({ menu, initialCategoryId }: { menu: Menu; initialCategoryId?: number }) {
  const [current, setCurrent] = useState(initialCategoryId ?? menu.categories[0]?.id);
  const [query, setQuery] = useState("");
  const results = searchItems(menu, query);
  const searching = query.trim().length >= 2;

  /* Setas, Home e End trocam a aba e levam o foco junto */
  function onTabKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const index = menu.categories.findIndex((c) => c.id === current);
    const next = nextTabIndex(index, event.key, menu.categories.length);
    if (next === null) return;
    event.preventDefault();
    const id = menu.categories[next].id;
    setCurrent(id);
    document.getElementById(tabId(id))?.focus();
  }

  return (
    <>
      <div className="lim busca">
        <label htmlFor="busca-cardapio">Buscar no cardápio</label>
        <input id="busca-cardapio" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Ex.: salmão"
          autoComplete="off" />
        <p className="sr-only" aria-live="polite">{searching ? searchSummary(results.length, query) : ""}</p>
      </div>
      {searching ? (
        <section aria-label="Resultado da busca">
          <h2 className="lim">{searchSummary(results.length, query)}</h2>
          {results.length > 0 && <ProductItem products={results} />}
        </section>
      ) : (
        <>
          <div role="tablist" aria-label="Categorias" className="lim abas" onKeyDown={onTabKeyDown}>
            {menu.categories.map((c) => (
              <ProductOptionSelected key={c.id} id={tabId(c.id)} contentValue={c.title} isSelected={current === c.id} controls="painel-categoria" onClick={() => setCurrent(c.id)} />
            ))}
          </div>
          <div id="painel-categoria" role="tabpanel" aria-labelledby={current !== undefined ? tabId(current) : undefined} tabIndex={0} aria-live="polite">
            <h2 className="sr-only">Itens da categoria</h2>
            <ProductItem products={current !== undefined ? byCategory(menu, current) : []} />
          </div>
        </>
      )}
      {(!searching || results.length > 0) && <PriceLegend />}
    </>
  );
}
/* Fim de CategoryMenu.tsx */
