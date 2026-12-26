/* Aplicação: estilos globais e rodapé comum */
import { useEffect, useRef } from "react";
import "../styles/globals.css";
import type { AppProps } from "next/app";
import { site } from "../lib/site";

/* Ano do rodapé. O HTML sai com o ano da publicação; depois da virada, o navegador põe o ano de hoje.
   Sem o suppressHydrationWarning, os dois anos diferentes dão o erro 418 do React, que refaz a página inteira */
function Ano() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (ref.current) ref.current.textContent = String(new Date().getFullYear());
  }, []);
  return <span ref={ref} suppressHydrationWarning>{new Date().getFullYear()}</span>;
}

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <Component {...pageProps} />
      <footer className="rodape">
        © <Ano /> {site.name}.{site.isDemo ? " Site de demonstração: preços e itens ilustrativos." : ""}
      </footer>
    </>
  );
}
/* Fim de _app.tsx */
