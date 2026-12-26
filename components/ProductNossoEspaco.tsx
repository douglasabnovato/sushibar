/* Atalho "Nosso espaço": o cartão inteiro é o link (antes só o texto pequeno era clicável) */
import Link from "next/link";
import IconNossoEspaco from "./Icons/IconNossoEspaco";

export default function ProductNossoEspaco() {
  return (
    <Link href="/nossoespaco" className="atalho">
      <span aria-hidden="true" className="atalho-icone"><IconNossoEspaco /></span>
      <span>
        <strong>Nosso espaço</strong>
        <span className="atalho-texto">Reservas para eventos</span>
      </span>
    </Link>
  );
}
/* Fim de ProductNossoEspaco.tsx */
