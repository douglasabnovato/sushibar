/* Pratos na esteira: até 4 por linha na mesa e 2 no celular */
import type { CSSProperties } from "react";
import type { MenuItem } from "../data/menu";
import ProductBox from "./ProductBox";

export default function ProductItem({ products }: { products: MenuItem[] }) {
  if (!products.length) return <p className="lim vazio">Nenhum item nesta categoria no momento.</p>;
  const colunas = { "--colunas": Math.min(products.length, 4), "--colunas-celular": Math.min(products.length, 2) } as CSSProperties;
  /* Uma linha só: a esteira vai de ponta a ponta da tela. Com mais linhas, cada prato leva o seu pedaço */
  return (
    <div className={`esteira${products.length <= 4 ? " esteira-unica" : ""}`}>
      <ul className="lim pratos" style={colunas}>
        {products.map((p) => <ProductBox key={p.id} item={p} />)}
      </ul>
    </div>
  );
}
/* Fim de ProductItem.tsx */
