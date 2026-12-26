/* Legenda das cores dos pratos */
import { FAIXAS } from "../lib/faixa";

export default function PriceLegend() {
  return (
    <div className="lim legenda">
      <p id="legenda-preco">A cor do prato mostra o preço:</p>
      <ul aria-labelledby="legenda-preco">
        {FAIXAS.map((f) => <li key={f.id} className={`faixa-${f.id}`}><span aria-hidden="true" />{f.rotulo}</li>)}
      </ul>
    </div>
  );
}
/* Fim de PriceLegend.tsx */
