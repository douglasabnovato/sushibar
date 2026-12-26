/* Cardápio com abas por categoria */
import type { GetStaticProps, InferGetStaticPropsType } from "next";
import Header from "../layouts/Header";
import CategoryMenu from "../components/CategoryMenu";
import { loadMenu, type Menu } from "../lib/menu";

export default function Cardapio({ menu }: InferGetStaticPropsType<typeof getStaticProps>) {
  return (
    <>
      <Header title="Cardápio" />
      <main id="conteudo" tabIndex={-1}>
        <h1 className="lim titulo">Cardápio</h1>
        <CategoryMenu menu={menu} />
      </main>
    </>
  );
}

export const getStaticProps: GetStaticProps<{ menu: Menu }> = async () => ({ props: { menu: await loadMenu() } });
/* Fim de cardapio.tsx */
