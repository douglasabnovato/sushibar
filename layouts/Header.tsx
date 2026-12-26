/* Cabeçalho com a arte do Sushibar, link de pular para o conteúdo e navegação principal (antes importava "next/Image", que quebra no Linux) */
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import headerImg from "../components/assets/header-img.jpg";
import headerText from "../components/assets/header-text-img.jpg";
import { site } from "../lib/site";

const LINKS = [["/", "Início"], ["/cardapio", "Cardápio"], ["/bebidas", "Bebidas"], ["/nossoespaco", "Nosso espaço"]] as const;

export default function Header({ title, hero = false }: { title: string; hero?: boolean }) {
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
      <header>
        <a href="#conteudo" className="pular-conteudo">Pular para o conteúdo</a>
        <nav aria-label="Principal" className="bg-tahiti-100 text-white">
          <ul className="flex flex-wrap gap-x-4 gap-y-1 px-3 py-2 text-sm">
            {LINKS.map(([href, label]) => <li key={href}><Link href={href} className="inline-block px-1 py-2 min-w-[44px] text-center underline-offset-4 hover:underline">{label}</Link></li>)}
          </ul>
        </nav>
        {site.isDemo && <p className="bg-white text-black text-sm text-center px-3 py-2">Site de demonstração: o restaurante, os preços e as reservas são de exemplo.</p>}
        {hero && (
          <div className="relative px-3 py-2">
            <Image src={headerImg} alt="" priority sizes="100vw" className="w-full h-auto rounded-3xl" />
            <Image src={headerText} alt="Sushibar" sizes="100vw" className="w-full h-auto" />
          </div>
        )}
      </header>
    </>
  );
}
/* Fim de Header.tsx */
