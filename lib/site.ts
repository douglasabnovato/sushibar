/* Dados do restaurante em um só lugar. Com isDemo, o site avisa que é demonstração e o WhatsApp abre sem número, para a mensagem não chegar a um desconhecido */
export const site = {
  name: "Sushibar",
  description: "Culinária japonesa com atmosfera refinada: cardápio, bebidas e reservas para eventos.",
  whatsapp: "5511999990000",
  isDemo: true,
  url: "https://douglasabnovato.github.io/sushibar/",
} as const;

/* Link do WhatsApp com mensagem codificada; na demonstração, a pessoa escolhe para quem mandar */
export const whatsappLink = (message: string, demo: boolean = site.isDemo) =>
  `https://wa.me/${demo ? "" : site.whatsapp}?text=${encodeURIComponent(message)}`;

/* Preço em reais */
export const brl = (value: number) => value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
/* Fim de site.ts */
