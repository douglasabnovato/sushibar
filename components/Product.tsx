/* Todos os produtos, uma esteira por categoria */
import type { Menu } from "../lib/menu";
import { byCategory } from "../lib/menu";
import ProductItem from "./ProductItem";

export default function Product({ menu }: { menu: Menu }) {
  return (
    <>
      {menu.categories.map((c) => (
        <section key={c.id} aria-labelledby={`cat-${c.id}`} className="categoria">
          <h2 id={`cat-${c.id}`} className="lim">{c.title}</h2>
          <ProductItem products={byCategory(menu, c.id)} />
        </section>
      ))}
    </>
  );
}
/* Fim de Product.tsx */
