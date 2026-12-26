/* Um prato da esteira: desenho, nome, descrição, preço e a faixa de preço por escrito */
import type { MenuItem } from "../data/menu";
import { faixaDePreco } from "../lib/faixa";
import { brl } from "../lib/site";
import ProductImage from "./ProductImage";

export default function ProductBox({ item }: { item: MenuItem }) {
  const faixa = faixaDePreco(item.price);
  return (
    <li className={`item faixa-${faixa.id}`}>
      <div className="prato"><ProductImage item={item} /></div>
      <div className="item-texto">
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        <p className="preco">{brl(item.price)}</p>
        <p className="faixa">{faixa.rotulo}</p>
      </div>
    </li>
  );
}
/* Fim de ProductBox.tsx */
