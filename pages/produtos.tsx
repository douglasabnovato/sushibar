/* Todos os produtos agrupados por categoria */
import type { GetStaticProps, InferGetStaticPropsType } from "next";
import Header from "../layouts/Header";
import PriceLegend from "../components/PriceLegend";
import Product from "../components/Product";
import { loadMenu, type Menu } from "../lib/menu";

export default function Produtos({ menu }: InferGetStaticPropsType<typeof getStaticProps>) {
  return (
    <>
      <Header title="Produtos" />
      <main id="conteudo" tabIndex={-1}>
        <h1 className="lim titulo">Todos os produtos</h1>
        <PriceLegend />
        <Product menu={menu} />
      </main>
    </>
  );
}

export const getStaticProps: GetStaticProps<{ menu: Menu }> = async () => ({ props: { menu: await loadMenu() } });
/* Fim de produtos.tsx */
