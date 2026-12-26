/* Bebidas: abre o cardápio já na categoria de bebidas */
import type { GetStaticProps, InferGetStaticPropsType } from "next";
import Header from "../layouts/Header";
import CategoryMenu from "../components/CategoryMenu";
import { loadMenu, type Menu } from "../lib/menu";

export default function Bebidas({ menu, drinksId }: InferGetStaticPropsType<typeof getStaticProps>) {
  return (
    <>
      <Header title="Bebidas" />
      <main id="conteudo" tabIndex={-1}>
        <h1 className="lim titulo">Bebidas</h1>
        <CategoryMenu menu={menu} initialCategoryId={drinksId} />
      </main>
    </>
  );
}

export const getStaticProps: GetStaticProps<{ menu: Menu; drinksId: number }> = async () => {
  const menu = await loadMenu();
  const drinks = menu.categories.find((c) => /bebida/i.test(c.title)) ?? menu.categories[0];
  return { props: { menu, drinksId: drinks?.id ?? 0 } };
};
/* Fim de bebidas.tsx */
