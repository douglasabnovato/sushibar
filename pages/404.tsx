/* Página 404 em português, com o menu e links de volta (antes era a página padrão do Next, em inglês e sem navegação) */
import Link from "next/link";
import Header from "../layouts/Header";

export default function NaoEncontrada() {
  return (
    <>
      <Header title="Página não encontrada" />
      <main id="conteudo" tabIndex={-1} className="perdida">
        <h1 className="lim titulo">Página não encontrada</h1>
        <p className="lim">O endereço não existe ou mudou. Erro 404.</p>
        {/* Um prato vazio passa na esteira */}
        <div className="esteira esteira-unica prato-vazio" aria-hidden="true"><div className="prato" /></div>
        <ul className="lim acoes">
          <li><Link href="/cardapio" className="botao">Ver o cardápio</Link></li>
          <li><Link href="/" className="botao botao-claro">Voltar ao início</Link></li>
        </ul>
      </main>
    </>
  );
}
/* Fim de 404.tsx */
