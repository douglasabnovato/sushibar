/* Link do WhatsApp: sem número na demonstração, com número no site real */
import { describe, expect, it } from "vitest";
import { site, whatsappLink } from "../lib/site";

describe("whatsappLink", () => {
  it("na demonstração, não leva número nenhum", () => {
    expect(whatsappLink("Olá!", true)).toBe("https://wa.me/?text=Ol%C3%A1!");
  });
  it("no site real, leva o número do restaurante", () => {
    expect(whatsappLink("Olá!", false)).toBe(`https://wa.me/${site.whatsapp}?text=Ol%C3%A1!`);
  });
});
/* Fim de site.test.ts */
