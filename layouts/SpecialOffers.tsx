/* Seção de destaques da página inicial */
import PriceLegend from "../components/PriceLegend";
import ProductItem from "../components/ProductItem";
import type { MenuItem } from "../data/menu";

export default function SpecialOffers({ products }: { products: MenuItem[] }) {
  return (
    <section aria-labelledby="destaques">
      <h2 id="destaques" className="lim">Destaques da casa</h2>
      <ProductItem products={products} />
      <PriceLegend />
    </section>
  );
}
/* Fim de SpecialOffers.tsx */
