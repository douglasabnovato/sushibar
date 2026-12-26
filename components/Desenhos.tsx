/* Desenhos dos pratos, em SVG: um por item do cardápio local. São decorativos (o nome vem no texto ao lado) */
import type { ReactNode } from "react";
import type { Desenho } from "../data/menu";

type Lugar = { x: number; y: number; width: number; height: number };
const Sombra = ({ rx = 58, cy = 112 }: { rx?: number; cy?: number }) => <ellipse cx="100" cy={cy} rx={rx} ry="8" fill="#000" opacity=".18" />;

/* Fatia de salmão sobre o arroz */
const Peca = (p: Lugar) => (
  <svg {...p} viewBox="0 0 100 70">
    <path d="M12 42c0-10 14-15 38-15s38 5 38 15-10 20-38 20-38-10-38-20z" fill="#fff" />
    <path d="M12 44c0 11 10 18 38 18s38-7 38-18c-2 8-14 11-38 11s-36-3-38-11z" fill="#dfe3e0" />
    <path d="M5 38C8 18 28 8 52 8s42 10 44 28c1 6-6 7-12 4-9-5-20-7-34-7s-25 3-33 8c-6 4-13 3-12-3z" fill="#f0733a" />
    <path d="M24 17c-4 5-7 11-8 18M42 10c-4 6-6 13-7 21M61 10c-2 6-3 13-3 21M78 17c-1 5-1 10 0 16" stroke="#ffc9a6" strokeWidth="3" fill="none" strokeLinecap="round" />
  </svg>
);

/* Rolo com a alga por fora */
const Rolo = (p: Lugar) => (
  <svg {...p} viewBox="0 0 60 64">
    <path d="M4 22v20c0 11 12 18 26 18s26-7 26-18V22z" fill="#18291f" />
    <ellipse cx="30" cy="22" rx="26" ry="17" fill="#22382b" />
    <ellipse cx="30" cy="22" rx="22" ry="13.5" fill="#fff" />
    <ellipse cx="25" cy="21" rx="8" ry="5.5" fill="#f0733a" />
    <ellipse cx="37" cy="21" rx="5.5" ry="5" fill="#8cc152" />
    <ellipse cx="31" cy="27.5" rx="5" ry="2.6" fill="#f6d365" />
  </svg>
);

/* Uramaki: o arroz com gergelim fica por fora da alga */
const Uramaki = (p: Lugar) => (
  <svg {...p} viewBox="0 0 60 64">
    <path d="M4 22v20c0 11 12 18 26 18s26-7 26-18V22z" fill="#e6e4d8" />
    <ellipse cx="30" cy="22" rx="26" ry="17" fill="#fbfaf2" stroke="#d5d2c2" />
    <ellipse cx="30" cy="22" rx="17" ry="10.5" fill="#22382b" />
    <ellipse cx="30" cy="22" rx="14" ry="8" fill="#fff" />
    <ellipse cx="25" cy="21.5" rx="7" ry="4.6" fill="#f0733a" />
    <ellipse cx="37" cy="22" rx="4.5" ry="3.6" fill="#5a9a3c" />
    <g fill="#b98b4a"><ellipse cx="12" cy="40" rx="2.2" ry="1.4" /><ellipse cx="22" cy="48" rx="2.2" ry="1.4" /><ellipse cx="33" cy="44" rx="2.2" ry="1.4" /><ellipse cx="43" cy="50" rx="2.2" ry="1.4" /><ellipse cx="49" cy="39" rx="2.2" ry="1.4" /></g>
  </svg>
);

/* Pastel dobrado, com o lado grelhado */
const Guioza = (p: Lugar) => (
  <svg {...p} viewBox="0 0 90 60">
    <path d="M4 46C6 20 24 6 46 6s38 16 40 40c0 8-14 11-41 11S4 54 4 46z" fill="#f3dfb4" stroke="#b98b4a" strokeWidth="2" />
    <path d="M6 46c6-4 20-5 39-5s34 1 40 5c0 7-14 10-40 10S6 53 6 46z" fill="#c98a3f" />
    <path d="M16 30c5-3 8-6 10-11M30 22c4-3 6-6 7-11M46 20c3-3 4-6 4-11M61 23c1-3 1-6 0-10M74 32c0-4-1-7-4-10" stroke="#b98b4a" strokeWidth="2.5" fill="none" strokeLinecap="round" />
  </svg>
);

/* Cone de alga: só o recheio muda de um temaki para o outro */
const Cone = ({ recheio }: { recheio: ReactNode }) => (
  <>
    <Sombra rx={46} cy={120} />
    <path d="M58 40c4-18 24-28 46-26 22 1 40 12 42 28l-20 20H74z" fill="#fbf7ea" stroke="#cfc9b4" strokeWidth="2" />
    {recheio}
    <path d="M52 40c18 14 76 18 100 0l-44 82c-2 4-7 4-9 0z" fill="#18291f" />
    <path d="M52 40c18 14 46 17 68 13l-16 71c-2 1-4 0-5-2z" fill="#263f31" />
  </>
);

const DESENHOS: Record<Desenho, ReactNode> = {
  sunomono: (
    <>
      <Sombra />
      <path d="M34 52h132c0 34-28 60-66 60S34 86 34 52z" fill="#e9eef0" />
      <path d="M52 78c8 20 26 34 48 34 38 0 66-26 66-60h-12c0 30-24 48-52 48-20 0-38-8-50-22z" fill="#c9d3d6" />
      <ellipse cx="100" cy="52" rx="66" ry="17" fill="#fff" />
      <ellipse cx="100" cy="53" rx="57" ry="13" fill="#d7e6c4" />
      <g stroke="#2f7a3f" strokeWidth="3.5" fill="#c4e39a"><ellipse cx="72" cy="49" rx="15" ry="9" /><ellipse cx="98" cy="43" rx="16" ry="9.5" /><ellipse cx="126" cy="48" rx="15" ry="9" /><ellipse cx="86" cy="56" rx="15" ry="8.5" /><ellipse cx="113" cy="57" rx="15" ry="8.5" /></g>
      <g fill="#fff8e2"><ellipse cx="92" cy="40" rx="2.6" ry="1.5" /><ellipse cx="104" cy="46" rx="2.6" ry="1.5" /><ellipse cx="74" cy="47" rx="2.6" ry="1.5" /><ellipse cx="124" cy="45" rx="2.6" ry="1.5" /><ellipse cx="88" cy="56" rx="2.6" ry="1.5" /><ellipse cx="114" cy="58" rx="2.6" ry="1.5" /></g>
    </>
  ),
  guioza: (
    <>
      <Sombra rx={84} />
      <Guioza x={14} y={18} width={62} height={42} /><Guioza x={70} y={12} width={62} height={42} /><Guioza x={126} y={20} width={62} height={42} />
      <Guioza x={4} y={58} width={70} height={48} /><Guioza x={66} y={54} width={70} height={48} /><Guioza x={128} y={60} width={70} height={48} />
    </>
  ),
  missoshiru: (
    <>
      <Sombra />
      <path d="M78 104h44l5 10H73z" fill="#5a1717" />
      <path d="M32 50h136c0 34-29 58-68 58S32 84 32 50z" fill="#8c2323" />
      <path d="M50 76c8 20 28 32 50 32 39 0 68-24 68-58h-12c0 30-25 46-54 46-21 0-40-7-52-20z" fill="#6b1a1a" />
      <ellipse cx="100" cy="50" rx="68" ry="18" fill="#a83232" />
      <ellipse cx="100" cy="51" rx="59" ry="14" fill="#d9a55b" />
      <path d="M58 52c10-8 22 6 34-2M106 58c12-8 24 4 38-4" stroke="#24523a" strokeWidth="5" fill="none" strokeLinecap="round" />
      <g fill="#fffdf3" stroke="#d8cfae"><path d="M82 42l12-3 7 5-12 4zM118 44l12-3 7 5-12 4zM92 56l12-3 7 5-12 4z" /></g>
      <g fill="none" stroke="#4f9a3a" strokeWidth="2.5"><circle cx="70" cy="45" r="3" /><circle cx="110" cy="42" r="3" /><circle cx="140" cy="52" r="3" /><circle cx="78" cy="59" r="3" /></g>
    </>
  ),
  combo: (
    <>
      <Sombra rx={88} cy={114} />
      <path d="M10 84h180l-8 20H18z" fill="#7a4a2b" /><path d="M4 72h192v14H4z" fill="#a4683f" />
      <Rolo x={12} y={30} width={44} height={47} /><Rolo x={50} y={30} width={44} height={47} />
      <Peca x={92} y={12} width={78} height={54} /><Peca x={112} y={28} width={80} height={56} />
      <Rolo x={30} y={42} width={44} height={47} /><Rolo x={68} y={42} width={44} height={47} />
    </>
  ),
  niguiri: (<><Sombra rx={84} cy={108} /><Peca x={4} y={20} width={106} height={74} /><Peca x={82} y={40} width={112} height={78} /></>),
  uramaki: (
    <>
      <Sombra rx={86} />
      <Uramaki x={18} y={14} width={50} height={54} /><Uramaki x={62} y={10} width={50} height={54} /><Uramaki x={106} y={12} width={50} height={54} /><Uramaki x={146} y={20} width={50} height={54} />
      <Uramaki x={2} y={50} width={54} height={58} /><Uramaki x={48} y={52} width={54} height={58} /><Uramaki x={94} y={52} width={54} height={58} /><Uramaki x={140} y={54} width={54} height={58} />
    </>
  ),
  temaki: (
    <Cone recheio={<>
      <path d="M66 36c2-14 14-24 28-22 8 1 12 8 10 16l-8 22-22-2z" fill="#f0733a" />
      <path d="M76 22c-2 8-3 16-2 24M89 17c-2 9-4 19-4 30" stroke="#ffc9a6" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M108 50l6-40M117 52l14-38M126 54l18-30" stroke="#5a9a3c" strokeWidth="6" strokeLinecap="round" />
    </>} />
  ),
  skin: (
    <Cone recheio={<>
      <path d="M64 40l6-28 14-4 2 40zM88 46l4-40 15 2-3 42z" fill="#8a4b22" />
      <path d="M72 18l8-2M71 27l10-2M93 14l10 1M92 25l10 1M91 36l10 1" stroke="#dca066" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M112 50l5-36M121 52l13-34M129 54l16-26" stroke="#5a9a3c" strokeWidth="5" strokeLinecap="round" />
      <path d="M66 44c10-8 18 4 28-3s20 4 32-2" stroke="#3b1c0c" strokeWidth="4" fill="none" strokeLinecap="round" />
    </>} />
  ),
  cha: (
    <>
      <Sombra rx={40} cy={118} />
      <path d="M66 12h68l-8 100c0 5-52 5-52 0z" fill="#eaf4f1" stroke="#8fa9a2" strokeWidth="2.5" />
      <path d="M69 36h62l-6 74c0 4-50 4-50 0z" fill="#a9c65a" /><ellipse cx="100" cy="36" rx="31" ry="6" fill="#c5dc7f" />
      <g fill="#f4fbf7" opacity=".85" stroke="#cfe3d6"><path d="M80 40l15-4 5 14-15 4zM106 38l15 3-3 15-15-3zM88 60l14 4-4 14-14-4z" /></g>
      <path d="M112 34L128 2" stroke="#2c7a58" strokeWidth="5" strokeLinecap="round" />
      <path d="M78 24l4 82" stroke="#fff" strokeWidth="4" opacity=".7" strokeLinecap="round" />
    </>
  ),
  lata: (
    <>
      <Sombra rx={40} cy={118} />
      <path d="M68 22h64l6 10v76l-6 8H68l-6-8V32z" fill="#c4312a" />
      <path d="M62 32h76v76l-6 8h-14V32z" fill="#9d231e" />
      <path d="M62 76c24-26 50 10 76-18v18c-26 26-52-10-76 18z" fill="#fff" />
      <path d="M68 116h64l-4 4H72z" fill="#aab6b3" /><ellipse cx="100" cy="21" rx="33" ry="7" fill="#dfe6e4" stroke="#8fa09b" strokeWidth="2" />
      <ellipse cx="104" cy="20" rx="10" ry="3" fill="#8fa09b" />
    </>
  ),
  saque: (
    <>
      <Sombra rx={66} cy={116} />
      <path d="M70 8h28c2 4-3 8-3 14 0 14 23 18 23 50 0 26-6 42-34 42s-34-16-34-42c0-32 23-36 23-50 0-6-5-10-3-14z" fill="#f6f8f7" stroke="#9fb0ab" strokeWidth="2" />
      <path d="M98 20c4 14 20 20 20 52 0 26-6 42-34 42 20-6 24-22 22-44-2-26-12-34-14-48z" fill="#d3ddda" /><path d="M51 66h66v10H50z" fill="#2d3b72" />
      <path d="M126 82h48l-7 28c-1 4-33 4-34 0z" fill="#f6f8f7" stroke="#9fb0ab" strokeWidth="2" /><ellipse cx="150" cy="82" rx="24" ry="6" fill="#e8edda" stroke="#9fb0ab" strokeWidth="2" />
      <path d="M140 70c-5-7 5-11 0-19M156 70c-5-7 5-11 0-19" stroke="#7f908b" strokeWidth="3" fill="none" strokeLinecap="round" />
    </>
  ),
};

export default function Desenhos({ nome }: { nome: Desenho }) {
  return <svg className="prato-desenho" viewBox="0 0 200 130" aria-hidden="true" focusable="false">{DESENHOS[nome]}</svg>;
}
/* Fim de Desenhos.tsx */
