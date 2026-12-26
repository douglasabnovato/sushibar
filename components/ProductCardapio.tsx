/* Atalho "Cardápio": o cartão inteiro é o link (antes só o texto pequeno era clicável) */
import Link from "next/link";
import IconCardapio from "./Icons/IconCardapio";

export default function ProductCardapio() {
  return (
    <Link href="/cardapio" className="atalho">
      <span aria-hidden="true" className="atalho-icone"><IconCardapio /></span>
      <span>
        <strong>Cardápio</strong>
        <span className="atalho-texto">Entradas, sushis e temakis</span>
      </span>
    </Link>
  );
}
/* Fim de ProductCardapio.tsx */
