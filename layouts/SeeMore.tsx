/* Atalhos para cardápio, bebidas e nosso espaço */
import ProductCardapio from "../components/ProductCardapio";
import ProductBebidas from "../components/ProductBebidas";
import ProductNossoEspaco from "../components/ProductNossoEspaco";

export default function SeeMore() {
  return (
    <section className="veja-mais" aria-labelledby="veja-mais">
      <div className="lim">
        <h2 id="veja-mais">Veja mais</h2>
        <div className="atalhos">
          <ProductCardapio />
          <ProductBebidas />
          <ProductNossoEspaco />
        </div>
      </div>
    </section>
  );
}
/* Fim de SeeMore.tsx */
