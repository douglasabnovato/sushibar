/* Nosso espaço: ambiente, eventos e reserva pelo WhatsApp (antes o botão "Clique aqui" não fazia nada) */
import Image from "next/image";
import Header from "../layouts/Header";
import Image1 from "./assets/image-nosso-espaco-1.png";
import Image2 from "./assets/image-nosso-espaco-2.png";
import Image3 from "./assets/image-nosso-espaco-3.png";
import { site, whatsappLink } from "../lib/site";

export default function NossoEspaco() {
  return (
    <>
      <Header title="Nosso espaço" />
      <main id="conteudo" tabIndex={-1}>
        <section className="lim lounge" aria-labelledby="lounge">
          <div>
            <h1 id="lounge">Lounge Sushibar</h1>
            <p>
              Com uma atmosfera refinada, o Sushibar oferece não só o melhor da gastronomia japonesa, mas também um espaço de convívio familiar com o maior conforto possível.
            </p>
          </div>
          <figure>
            <Image src={Image1} alt="Mãos seguram uma bandeja de sashimi e um potinho de molho" sizes="346px" priority />
            <figcaption>
              <strong>Você irá se impressionar!</strong>
              <span>Estaremos dispostos a te atender com todo o carinho e dedicação!</span>
            </figcaption>
          </figure>
        </section>
        <section className="eventos" aria-labelledby="eventos">
          <div className="lim">
            <div className="eventos-texto">
              <h2>Sobre nós</h2>
              <p>Estamos servindo nossos clientes há mais de 10 anos, proporcionando momentos especiais e marcantes.</p>
              <h2 id="eventos">Que tal comemorar seu aniversário ou realizar um evento em grande estilo?</h2>
              <p>O Sushibar é o local perfeito para reunir amigos e familiares em aniversários e formaturas.</p>
              <p className="convite">Deseja marcar uma reserva ou evento?</p>
              {site.isDemo && <p>Nesta demonstração, o botão abre o seu WhatsApp com a mensagem pronta. Nenhuma reserva é feita.</p>}
              <a href={whatsappLink("Olá! Gostaria de fazer uma reserva no Sushibar.")} target="_blank" rel="noopener noreferrer" className="botao">
                Reservar pelo WhatsApp<span className="sr-only"> (abre em nova aba)</span>
              </a>
            </div>
            <div className="eventos-fotos">
              <Image src={Image2} alt="Par de hashis" sizes="152px" />
              <Image src={Image3} alt="Niguiris e uramakis numa pedra redonda de ardósia" sizes="171px" />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
/* Fim de nossoespaco.tsx */
