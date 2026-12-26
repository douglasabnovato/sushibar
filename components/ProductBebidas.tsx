/* Atalho "Bebidas": o cartão inteiro é o link (antes só o texto pequeno era clicável) */
import Link from "next/link";
import IconBebida from "./Icons/IconBebida";

export default function ProductBebidas() {
  return (
    <Link href="/bebidas" className="atalho">
      <span aria-hidden="true" className="atalho-icone"><IconBebida /></span>
      <span>
        <strong>Bebidas</strong>
        <span className="atalho-texto">Chá verde, refrigerante e saquê</span>
      </span>
    </Link>
  );
}
/* Fim de ProductBebidas.tsx */
