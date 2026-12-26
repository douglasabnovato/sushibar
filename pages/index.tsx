/* Página inicial: cabeçalho, destaques e atalhos */
import Link from "next/link";
import type { GetStaticProps, InferGetStaticPropsType } from "next";
import Header from "../layouts/Header";
import SpecialOffers from "../layouts/SpecialOffers";
import SeeMore from "../layouts/SeeMore";
import { featured, loadMenu, type Menu } from "../lib/menu";

export default function Home({ menu }: InferGetStaticPropsType<typeof getStaticProps>) {
  return (
    <>
      <Header title="Sushibar" />
      <main id="conteudo" tabIndex={-1}>
        <div className="lim abertura">
          <div>
            <h1>Sushibar<span className="sr-only"> — culinária japonesa</span></h1>
            <p>Culinária japonesa: niguiris, temakis e combos do sushiman.</p>
          </div>
          <Link href="/cardapio" className="botao">Ver cardápio</Link>
        </div>
        <SpecialOffers products={featured(menu)} />
        <SeeMore />
      </main>
    </>
  );
}

export const getStaticProps: GetStaticProps<{ menu: Menu }> = async () => ({ props: { menu: await loadMenu() } });
/* Fim de index.tsx */
