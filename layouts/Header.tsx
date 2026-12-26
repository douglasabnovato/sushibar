/* Cabeçalho com a marca, link de pular para o conteúdo e navegação principal (antes importava "next/Image", que quebra no Linux) */
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { site } from "../lib/site";

const LINKS = [["/", "Início"], ["/cardapio", "Cardápio"], ["/bebidas", "Bebidas"], ["/nossoespaco", "Nosso espaço"]] as const;

export default function Header({ title }: { title: string }) {
  const { pathname } = useRouter();
  return (
    <>
      <Head>
        <title>{title === site.name ? `${site.name} — culinária japonesa` : `${title} | ${site.name}`}</title>
        <meta name="description" content={site.description} />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="pt_BR" />
        <meta property="og:url" content={site.url} />
        <meta property="og:title" content={`${site.name}: cardápio japonês${site.isDemo ? " (demonstração)" : ""}`} />
        <meta property="og:description" content={site.description} />
        <meta property="og:image" content={`${site.url}cartao.jpg`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Sushibar: cardápio japonês com busca, bebidas e espaço. Site de demonstração" />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>
      <header className="topo">
        <a href="#conteudo" className="pular-conteudo">Pular para o conteúdo</a>
        <div className="lim barra">
          {/* Atalho do mouse para o início; no teclado e no leitor de tela, o link "Início" do menu faz isso */}
          <Link href="/" className="marca" tabIndex={-1} aria-hidden="true">{site.name}</Link>
          <nav aria-label="Principal">
            <ul>
              {LINKS.map(([href, label]) => <li key={href}><Link href={href} aria-current={pathname === href ? "page" : undefined}>{label}</Link></li>)}
            </ul>
          </nav>
        </div>
        {site.isDemo && <p className="aviso">Site de demonstração: o restaurante, os preços e as reservas são de exemplo.</p>}
      </header>
    </>
  );
}
/* Fim de Header.tsx */
