/* Fluxo principal na tela: do início ao preço de um prato pela busca e pelas abas, com axe nas 5 páginas e na 404, teclado (cardápio, página inicial, Nosso espaço e celular) e sistema em modo escuro. Roda na mesa e a 320 px (playwright.config.ts), com a medida de corte nas 2 bordas antes de cada axe */
import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const PAGINAS = [
  ["", "Sushibar — culinária japonesa"],
  ["cardapio/", "Cardápio"],
  ["bebidas/", "Bebidas"],
  ["produtos/", "Todos os produtos"],
  ["nossoespaco/", "Lounge Sushibar"],
] as const;

/* Sem rolagem lateral e sem conteúdo cortado (#35). Três medidas:
   1. a largura do documento não passa da área visível;
   2. nenhum elemento visível passa da borda direita nem da esquerda;
   3. nenhuma caixa com overflow-x hidden ou clip esconde conteúdo mais largo que ela (o título
      cortado dentro do card, que fica com a caixa na tela; R19 do #38).
   Não tirar a 2ª nem a 3ª: é a única que pega o corte por overflow: hidden (que não muda o scrollWidth)
   e o corte à esquerda (que não gera rolagem), como provaram as mutações da R19 do huntweb-swapi#57.
   Ficam de fora o invisível de propósito: visibility: hidden, opacity: 0 e o 1 x 1 px do leitor de tela.
   O link "Pular para o conteúdo" fica acima da tela, e não ao lado, por isso não precisa de exceção */
async function semCorteLateral(page: Page) {
  const { largura, janela, fora, cortados } = await page.evaluate(() => {
    const janela = document.documentElement.clientWidth;
    const fora = Array.from(document.querySelectorAll("body *"))
      .filter((e) => {
        const c = e.getBoundingClientRect();
        if (c.width <= 1 || c.height <= 1) return false;
        if (c.right <= janela + 1 && c.left >= -1) return false;
        const s = getComputedStyle(e);
        return s.visibility !== "hidden" && s.opacity !== "0";
      })
      .slice(0, 5)
      .map((e) => {
        const c = e.getBoundingClientRect();
        return `${e.tagName}${e.id ? "#" + e.id : ""}${e.classList[0] ? "." + e.classList[0] : ""} (${Math.round(c.left)} a ${Math.round(c.right)} px)`;
      });
    const cortados = Array.from(document.querySelectorAll("body, body *"))
      .filter((e) => {
        const c = e.getBoundingClientRect();
        if (c.width <= 1 || c.height <= 1) return false;
        const s = getComputedStyle(e);
        if (s.overflowX !== "hidden" && s.overflowX !== "clip") return false;
        return e.scrollWidth > e.clientWidth + 1 && s.visibility !== "hidden" && s.opacity !== "0";
      })
      .slice(0, 5)
      .map((e) => `${e.tagName}${e.id ? "#" + e.id : ""}${e.classList[0] ? "." + e.classList[0] : ""} (${e.scrollWidth} px em ${e.clientWidth} px)`);
    return { largura: document.documentElement.scrollWidth, janela, fora, cortados };
  });
  expect(largura, "rolagem lateral").toBeLessThanOrEqual(janela);
  expect(fora, "elementos além das bordas").toEqual([]);
  expect(cortados, "conteúdo escondido dentro de uma caixa").toEqual([]);
}

/* axe sem violações nas regras WCAG A e AA; antes, a medida de corte lateral */
async function semViolacoes(page: Page) {
  await semCorteLateral(page);
  const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
  expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
}

/* Contorno do elemento focado, para conferir o foco visível */
const contorno = (page: Page) => page.locator(":focus").evaluate((el) => { const c = getComputedStyle(el); return { estilo: c.outlineStyle, largura: parseFloat(c.outlineWidth) }; });

for (const [caminho, titulo] of PAGINAS) {
  test(`axe sem violações em /${caminho}`, async ({ page }) => {
    await page.goto(caminho);
    await expect(page.getByRole("heading", { level: 1, name: titulo })).toBeAttached();
    await semViolacoes(page);
    /* Margem dos pratos (#39): a pelo menos 12 px das 2 bordas; antes, a 4 px. Só nos pratos, não em todo elemento (a esteira vai de ponta a ponta de propósito).
       Exige pelo menos 1 card (R19 do QA no #42: se o seletor não achar nada, o laço passava vazio) e mede cada aba do Cardápio */
    const largura = page.viewportSize()!.width;
    const medirCards = async (onde: string) => {
      const cards = await page.locator("main li.item").evaluateAll((els) => els.map((e) => { const r = e.getBoundingClientRect(); return [r.left, r.right]; }));
      if (caminho !== "nossoespaco/") expect(cards.length, `nenhum card achado pelo seletor em ${onde}`).toBeGreaterThan(0);
      for (const [esq, dir] of cards) {
        expect(esq, `margem esquerda do card em ${onde}`).toBeGreaterThanOrEqual(11.5);
        expect(largura - dir, `margem direita do card em ${onde}`).toBeGreaterThanOrEqual(11.5);
      }
    };
    await medirCards(`/${caminho}`);
    if (caminho === "cardapio/") {
      for (const aba of await page.getByRole("tab").all()) {
        await aba.click();
        await medirCards(`a aba ${(await aba.textContent())?.trim()}`);
      }
    }
    /* A abertura da página inicial também fica a 12 px ou mais (R19 do UX/UI no #42, nota 1) */
    if (caminho === "") {
      const titulo = (await page.getByRole("heading", { level: 1 }).boundingBox())!;
      const botao = (await page.getByRole("main").getByRole("link", { name: "Ver cardápio" }).boundingBox())!;
      expect(titulo.x, "margem esquerda da abertura").toBeGreaterThanOrEqual(11.5);
      expect(largura - (botao.x + botao.width), "margem direita da abertura").toBeGreaterThanOrEqual(11.5);
    }
  });
}

test("acha o preço de um prato pelo menu, pela busca e pelas abas", async ({ page }) => {
  await page.goto("");
  await page.getByRole("navigation", { name: "Principal" }).getByRole("link", { name: "Cardápio" }).click();
  await expect(page).toHaveURL(/\/sushibar\/cardapio\/$/);
  await expect(page.getByRole("heading", { level: 1, name: "Cardápio" })).toBeVisible();

  const busca = page.getByLabel("Buscar no cardápio");
  await busca.fill("salmão");
  const resultado = page.getByRole("region", { name: "Resultado da busca" });
  await expect(resultado.getByRole("listitem")).toHaveCount(4);
  await expect(resultado.getByRole("listitem").filter({ hasText: "Niguiri de salmão" })).toContainText("R$");
  await semViolacoes(page);

  /* O nome da aba também serve de busca (#59) */
  await busca.fill("bebidas");
  await expect(resultado.getByRole("listitem")).toHaveCount(3);
  await expect(resultado.getByRole("listitem").filter({ hasText: "Refrigerante lata" })).toContainText("R$");

  await busca.fill("pizza");
  await expect(resultado).toContainText("Nenhum");
  await expect(page.getByRole("tablist")).toHaveCount(0);
  await expect(page.getByText("A cor do prato mostra o preço:")).toHaveCount(0);

  await busca.fill("");
  const abas = page.getByRole("tab");
  await expect(abas.first()).toHaveAttribute("aria-selected", "true");
  await abas.first().focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("tab", { name: "Sushis" })).toBeFocused();
  await expect(page.getByRole("tab", { name: "Sushis" })).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("tabpanel")).toContainText("Combo Sushibar");
  await page.keyboard.press("End");
  await expect(page.getByRole("tab", { name: "Bebidas" })).toBeFocused();
  await expect(page.getByRole("tabpanel")).toContainText("Chá verde gelado");
  /* O cardápio com as abas, depois de ir até a última */
  await semCorteLateral(page);
});

test("o primeiro Tab mostra o link de pular, que leva ao conteúdo; o foco fica visível", async ({ page }) => {
  await page.goto("cardapio/");
  await page.keyboard.press("Tab");
  const pular = page.getByRole("link", { name: "Pular para o conteúdo" });
  await expect(pular).toBeFocused();
  await expect(pular).toBeInViewport();
  expect(await contorno(page)).toEqual({ estilo: "solid", largura: 3 });

  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByLabel("Buscar no cardápio")).toBeFocused();

  await page.keyboard.press("Shift+Tab");
  await expect(page.getByRole("link", { name: "Nosso espaço" })).toBeFocused();
  expect(await contorno(page)).toEqual({ estilo: "solid", largura: 3 });
});

/* O app não tem tema escuro próprio: força o claro (color-scheme: light). Com o sistema em modo escuro, a tela segue clara e legível (defeito de 03/11/2026) */
test("com o sistema em modo escuro, o cardápio segue claro e sem violações", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("cardapio/");
  const cores = await page.locator("body").evaluate((el) => { const c = getComputedStyle(el); return [c.color, c.backgroundColor]; });
  expect(cores).toEqual(["rgb(20, 38, 31)", "rgb(241, 245, 244)"]);
  await semViolacoes(page);
});

test("rota que não existe mostra a página 404 em português, com o menu e o link para o cardápio", async ({ page }) => {
  const resposta = await page.goto("nao-existe/");
  expect(resposta?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1, name: "Página não encontrada" })).toBeVisible();
  await expect(page).toHaveTitle("Página não encontrada | Sushibar");
  await expect(page.getByRole("navigation", { name: "Principal" })).toBeVisible();
  await semViolacoes(page);
  await page.getByRole("main").getByRole("link", { name: "Ver o cardápio" }).click();
  await expect(page).toHaveURL(/\/sushibar\/cardapio\/$/);
  await expect(page.getByRole("heading", { level: 1, name: "Cardápio" })).toBeVisible();
});

test("todas as páginas avisam que o site é demonstração, e o cartão do link tem imagem publicada", async ({ page, request }) => {
  for (const [caminho] of PAGINAS) {
    await page.goto(caminho);
    await expect(page.getByText("Site de demonstração: o restaurante, os preços e as reservas são de exemplo.")).toBeVisible();
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", "https://douglasabnovato.github.io/sushibar/cartao.jpg");
  }
  expect((await request.get("cartao.jpg")).status()).toBe(200);
});

/* Cor do contorno do foco: o azul #1d4ed8 do app, e não o contorno padrão do navegador */
const corDoContorno = (page: Page) => page.locator(":focus").evaluate((el) => getComputedStyle(el).outlineColor);
const AZUL_FOCO = "rgb(29, 78, 216)";

test("na página inicial, o Tab passa por Ver cardápio e pelos 3 atalhos de Veja mais com foco visível", async ({ page }) => {
  await page.goto("");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Pular para o conteúdo" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();

  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Ver cardápio" })).toBeFocused();
  expect(await contorno(page)).toEqual({ estilo: "solid", largura: 3 });
  expect(await corDoContorno(page)).toBe(AZUL_FOCO);

  const vejaMais = page.getByRole("region", { name: "Veja mais" });
  for (const nome of ["Cardápio", "Bebidas", "Nosso espaço"]) {
    await page.keyboard.press("Tab");
    await expect(vejaMais.getByRole("link", { name: nome })).toBeFocused();
    expect(await contorno(page)).toEqual({ estilo: "solid", largura: 3 });
    expect(await corDoContorno(page)).toBe(AZUL_FOCO);
  }
});

test("em Nosso espaço, o link de reserva recebe foco pelo Tab e abre o WhatsApp com a mensagem", async ({ page }) => {
  await page.goto("nossoespaco/");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  await page.keyboard.press("Tab");

  const reservar = page.getByRole("link", { name: /Reservar pelo WhatsApp/ });
  await expect(reservar).toBeFocused();
  expect(await contorno(page)).toEqual({ estilo: "solid", largura: 3 });
  const href = new URL((await reservar.getAttribute("href")) ?? "");
  expect(href.hostname).toBe("wa.me");
  /* Demonstração: sem número, a mensagem não chega a um desconhecido */
  expect(href.pathname).toBe("/");
  await expect(page.getByText("Nenhuma reserva é feita.")).toBeVisible();
  expect(href.searchParams.get("text")).toBe("Olá! Gostaria de fazer uma reserva no Sushibar.");
  await expect(reservar).toHaveAttribute("target", "_blank");
});

/* Na mesa, encolhe para 375 px; no projeto celular-320, roda a 320 px (R19 do #38: antes rodava a 375 nos dois) */
test("no celular (375 px na mesa, 320 no celular-320), o menu principal é alcançado pelo Tab, com foco visível", async ({ page }) => {
  if ((page.viewportSize()?.width ?? 0) > 375) await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Pular para o conteúdo" })).toBeFocused();

  const menu = page.getByRole("navigation", { name: "Principal" });
  for (const nome of ["Início", "Cardápio", "Bebidas", "Nosso espaço"]) {
    await page.keyboard.press("Tab");
    const link = menu.getByRole("link", { name: nome });
    await expect(link).toBeFocused();
    await expect(link).toBeInViewport();
    expect(await contorno(page)).toEqual({ estilo: "solid", largura: 3 });
  }
  await semCorteLateral(page);
});
/* Fim de fluxo.e2e.ts */

/* Tailwind 4 (#27): as utilidades ficam em @layer, e o CSS próprio fora de camada ganharia delas. Este teste pega isso:
   a cor do texto dos botões (as peças ficam em components, que ganha do a { color: inherit } do base), o fundo branco da busca e o contorno dela no foco */
test("as peças ganham do CSS de base: cor dos botões, fundo e contorno da busca", async ({ page }) => {
  await page.goto("./");
  await expect(page.getByRole("main").getByRole("link", { name: "Ver cardápio" })).toHaveCSS("color", "rgb(255, 255, 255)");
  await page.goto("./nada-aqui");
  await expect(page.getByRole("main").getByRole("link").first()).toHaveCSS("color", "rgb(255, 255, 255)");
  await page.goto("./cardapio");
  const busca = page.getByLabel("Buscar no cardápio");
  await expect(busca).toHaveCSS("background-color", "rgb(255, 255, 255)");
  await busca.focus();
  await page.keyboard.press("Shift+Tab");
  await page.keyboard.press("Tab");
  await expect(busca).toHaveCSS("outline", "3px solid rgb(29, 78, 216)");
});

/* Tailwind 4 (#27, R19 do QA no #47): os valores do v3 que o v4 mudaria em silêncio. A mãozinha nas abas e a altura de linha 1.5 */
test("o que o v4 mudaria fica como no v3: mãozinha nas abas e altura de linha", async ({ page }) => {
  await page.goto("./");
  const menu = page.getByRole("navigation").first().locator("ul");
  await expect(menu).toHaveCSS("font-size", "16px");
  await expect(menu).toHaveCSS("line-height", "24px");
  await page.goto("./cardapio");
  await expect(page.getByRole("tab").first()).toHaveCSS("cursor", "pointer");
});

/* Contraste do placeholder da busca (#48, W-1.4.3): #595959 sobre o branco dá 7:1, o mesmo do exemplo da busca do huntweb-swapi.
   A opacidade 1 vem do preflight do v4 e impede o Firefox de clarear a cor; o fundo branco é conferido no teste da busca acima.
   Roda também com o sistema em modo escuro: uma regra dark: no placeholder passaria só no claro (R19 do QA no #49) */
for (const tema of ["light", "dark"] as const) {
  test(`o placeholder da busca tem contraste de 7:1 (sistema ${tema === "light" ? "claro" : "escuro"})`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: tema });
    await page.goto("./cardapio");
    const estilo = await page.getByLabel("Buscar no cardápio").evaluate((e) => {
      const p = getComputedStyle(e, "::placeholder");
      return { cor: p.color, opacidade: p.opacity };
    });
    expect(estilo).toEqual({ cor: "rgb(89, 89, 89)", opacidade: "1" });
  });
}

/* A cor do prato nunca é a única pista do preço (WCAG 1.4.1): todo prato traz o preço e a faixa por escrito, e a faixa bate com a cor e com a legenda */
test("todo prato diz a faixa de preço em texto, igual à da legenda", async ({ page }) => {
  await page.goto("produtos/");
  const legenda = page.getByRole("list", { name: "A cor do prato mostra o preço:" }).getByRole("listitem");
  await expect(legenda).toHaveText(["até R$ 20", "de R$ 20 a R$ 40", "acima de R$ 40"]);
  const rotulos = await legenda.allTextContents();
  const pratos = await page.locator("main li.item").evaluateAll((els) => els.map((e) => ({
    preco: Number(e.querySelector(".preco")!.textContent!.replace(/[^\d,]/g, "").replace(",", ".")),
    faixa: e.querySelector(".faixa")!.textContent,
    classe: e.className,
    cor: getComputedStyle(e.querySelector(".prato")!, "::before").borderTopColor,
  })));
  expect(pratos).toHaveLength(11);
  const cores = ["rgb(44, 122, 88)", "rgb(191, 69, 13)", "rgb(45, 59, 114)"];
  for (const p of pratos) {
    const i = p.preco <= 20 ? 0 : p.preco <= 40 ? 1 : 2;
    expect(p.faixa).toBe(rotulos[i]);
    expect(p.cor).toBe(cores[i]);
  }
});

/* Alvos de toque de 44 px (WCAG 2.5.5) em tudo o que se clica, nas 5 páginas e na 404 */
test("menu, abas, busca, botões e atalhos têm pelo menos 44 px", async ({ page }) => {
  for (const caminho of [...PAGINAS.map(([c]) => c), "nao-existe/"]) {
    await page.goto(caminho);
    const pequenos = await page.locator("a:not(.pular-conteudo):not([aria-hidden]), button, input").evaluateAll((els) => els
      .map((e) => ({ nome: e.textContent || e.id, r: e.getBoundingClientRect() }))
      .filter(({ r }) => r.width < 43.5 || r.height < 43.5)
      .map(({ nome, r }) => `${nome}: ${Math.round(r.width)} x ${Math.round(r.height)}`));
    expect(pequenos, `alvos pequenos em /${caminho}`).toEqual([]);
  }
});

/* Os pratos chegam uma vez pela esteira; com movimento reduzido, nada se mexe. A entrada não pode criar rolagem lateral */
test("a entrada dos pratos respeita prefers-reduced-motion e não estica a página", async ({ page }) => {
  const animacoes = () => page.evaluate(() => document.getAnimations().filter((a) => a instanceof CSSAnimation).map((a) => a.effect!.getTiming().iterations));
  await page.goto("");
  expect(await page.locator(".prato > *").first().evaluate((e) => getComputedStyle(e).animationName)).toBe("none");
  expect(await animacoes()).toEqual([]);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  expect(await page.locator(".prato > *").first().evaluate((e) => getComputedStyle(e).animationName)).toBe("chegar");
  expect((await animacoes()).every((vezes) => vezes === 1)).toBe(true);
  await semCorteLateral(page);
});

/* O menu diz em que página a pessoa está, também para o leitor de tela */
test("o menu marca a página atual", async ({ page }) => {
  const atual = page.getByRole("navigation", { name: "Principal" }).locator("[aria-current=page]");
  for (const [caminho, nome] of [["", "Início"], ["cardapio/", "Cardápio"], ["bebidas/", "Bebidas"], ["nossoespaco/", "Nosso espaço"]] as const) {
    await page.goto(caminho);
    await expect(atual).toHaveText([nome]);
  }
});

/* A legenda explica o anel antes dos pratos: no fim da página, em Todos os produtos, ela ficava umas 3 telas abaixo do primeiro prato no celular */
test("a legenda das faixas aparece na primeira tela, antes do primeiro prato", async ({ page }) => {
  const altura = page.viewportSize()!.height;
  const antesDosPratos = async (onde: string) => {
    const legenda = (await page.locator(".legenda").boundingBox())!;
    const prato = (await page.locator("main li.item").first().boundingBox())!;
    expect(legenda.y + legenda.height, `legenda antes do prato em ${onde}`).toBeLessThanOrEqual(prato.y + 1);
    expect(legenda.y + legenda.height, `legenda na primeira tela em ${onde}`).toBeLessThanOrEqual(altura);
  };
  for (const caminho of ["cardapio/", "bebidas/", "produtos/"]) {
    await page.goto(caminho);
    await antesDosPratos(caminho);
  }
  await page.goto("cardapio/");
  await page.getByLabel("Buscar no cardápio").fill("salmão");
  await antesDosPratos("busca");
});

/* Verde e laranja se confundem para parte das pessoas: o prato do meio tem anel duplo, no prato e na legenda */
test("o anel da faixa do meio tem desenho próprio, não só outra cor", async ({ page }) => {
  await page.goto("produtos/");
  const estilos = await page.locator("main li.item").evaluateAll((els) => els.map((e) => [e.className.match(/faixa-\d/)![0], getComputedStyle(e.querySelector(".prato")!, "::before").borderTopStyle]));
  for (const [faixa, estilo] of estilos) expect(estilo, faixa).toBe(faixa === "faixa-2" ? "double" : "solid");
  expect(await page.locator(".legenda li span").evaluateAll((els) => els.map((e) => getComputedStyle(e).borderTopStyle))).toEqual(["solid", "double", "solid"]);
});

/* O item com desenho não leva a foto junto: nem baixada, nem nos dados da página */
test("nenhuma foto do cardápio é baixada sem aparecer", async ({ page, request }) => {
  const fotos: string[] = [];
  page.on("request", (r) => { if (/(sunomono|sushibar)-img/.test(r.url())) fotos.push(r.url()); });
  for (const caminho of ["", "cardapio/", "bebidas/", "produtos/"]) {
    await page.goto(caminho, { waitUntil: "networkidle" });
    expect(await (await request.get(caminho || "./")).text(), `dados de /${caminho}`).not.toMatch(/(sunomono|sushibar)-img/);
  }
  expect(fotos).toEqual([]);
});

/* Letra reserva larga (Verdana no Windows, DejaVu no Linux) e palavra comprida que volta na mensagem da busca: nada passa da borda */
test("com letra larga, as páginas e a busca sem resultado não rolam para o lado", async ({ page }) => {
  const larga = async (caminho: string) => {
    await page.goto(caminho);
    await page.addStyleTag({ content: '* { font-family: Verdana, "DejaVu Sans" !important; }' });
  };
  for (const [caminho] of PAGINAS) {
    await larga(caminho);
    await semCorteLateral(page);
  }
  await larga("cardapio/");
  await page.getByLabel("Buscar no cardápio").fill("palavra".repeat(12));
  await expect(page.getByRole("region", { name: "Resultado da busca" })).toContainText("Nenhum");
  /* O campo rola por dentro, como todo campo de texto: aqui vale só a página */
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
});

/* A página é montada na publicação, com o ano daquele dia. Depois da virada, o rodapé troca o ano sem erro do React ("Text content does not match") */
test("depois da virada do ano, o rodapé mostra o ano novo e o console fica limpo", async ({ page }) => {
  const erros: string[] = [];
  page.on("pageerror", (e) => erros.push(e.message));
  page.on("console", (m) => { if (m.type() === "error") erros.push(m.text()); });
  const anoNovo = new Date().getFullYear() + 1;
  await page.clock.setFixedTime(new Date(anoNovo, 0, 1, 12));
  for (const [caminho] of PAGINAS) {
    await page.goto(caminho, { waitUntil: "networkidle" });
    await expect(page.locator(".rodape"), caminho || "início").toContainText(`© ${anoNovo} Sushibar.`);
  }
  expect(erros).toEqual([]);
});
