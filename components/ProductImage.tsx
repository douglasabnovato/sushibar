/* O que vai em cima do prato: o desenho do item; sem desenho, a foto do Supabase; sem foto, a inicial do nome */
import Image from "next/image";
import type { MenuItem } from "../data/menu";
import Desenhos from "./Desenhos";

export default function ProductImage({ item }: { item: MenuItem }) {
  if (item.drawing) return <Desenhos nome={item.drawing} />;
  if (item.image) return <Image src={item.image} alt="" width={186} height={122} className="prato-foto" />;
  return <span aria-hidden="true" className="prato-inicial">{item.title.charAt(0)}</span>;
}
/* Fim de ProductImage.tsx */
