import { chromium } from "playwright";
import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
const root = process.env.BASE || "http://localhost:3010";
const paths = [
  ...readFileSync("out/sitemap.xml", "utf8").matchAll(
    /<loc>https:\/\/nevila\.com\.br(.*?)<\/loc>/g,
  ),
].map((m) => m[1]);
assert.equal(paths.length, 16);
const browser = await chromium.launch({
  executablePath: process.env.CHROME,
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
const errors = new Set();
try {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  page.setDefaultTimeout(8000);
  page.on("pageerror", (e) => errors.add(e.message));
  page.on("pageerror", (e) => console.error(e.message));
  page.on("response", (r) => {
    if (r.status() >= 400) errors.add(r.url() + " " + r.status());
  });
  page.on("request", (r) => {
    if (!r.url().startsWith(root) && /^https?:/.test(r.url()))
      errors.add("External " + r.url());
  });
  for (const path of paths) {
    const r = await page.goto(root + path);
    assert.equal(r.status(), 200, path);
    await page.waitForSelector("h1");
    assert.equal(
      await page.locator("link[rel=canonical]").getAttribute("href"),
      "https://nevilachat.com" + path,
    );
    const links = await page
      .locator("a")
      .evaluateAll((links) => links.map((l) => l.getAttribute("href")));
    for (const dest of links)
      assert(
        paths.includes(dest) ||
          (dest?.startsWith("#") && (await page.locator(dest).count()) === 1) ||
          /^https:\/\/nevila\.app\/(login|register|afiliados|forgot-password|termos|planos)$/.test(
            dest,
          ),
        dest,
      );
    for (const width of [1440, 1024, 768, 390, 320]) {
      await page.setViewportSize({ width, height: 840 });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - innerWidth,
      );
      if (overflow > 1)
        errors.add(path + " " + width + " overflow " + overflow);
    }
    if (path === "/aplicativos/") {
      assert.equal(await page.locator("article").count(), 28);
      await page.locator("input").fill("imobiliaria");
      await page.waitForFunction(
        () => document.querySelectorAll("article").length === 1,
      );
    }
    if (path === "/ajuda/") {
      await page.locator("input").fill("senha");
      await page.locator("summary").first().click();
      await page.waitForSelector("details[open]");
    }
    if (path === "/") {
      assert.equal(await page.locator(".examples .mini-sheet").count(), 3);
      assert.equal(await page.locator(".examples img").count(), 0);
    }
    if (path === "/agentes/") {
      await page.waitForLoadState("networkidle");
      await page.getByText("Ver demonstração").click();
      await page.waitForSelector(
        ".builder >> text=Agendar visitas ao estúdio.",
      );
      await page.getByLabel("Mostrar Conhecimento").click();
      await page.waitForSelector(".builder >> text=Agente salvo");
      await page.getByLabel("Mostrar Teste").click();
      await page.waitForSelector(".agent-answer >> text=Pode sim!");
      await page.getByLabel("Rever animação").click();
      await page.getByLabel("Pausar animação").click();
      const editor = page.locator(".editor");
      const before = await editor.textContent();
      await page.waitForTimeout(600);
      assert.equal(await editor.textContent(), before);
      await page.getByLabel("Reproduzir animação").click();
      await page.waitForSelector(".editor >> text=Próximo");
    }
    console.log(path);
  }
  await page.goto(root);
  await page.waitForLoadState("networkidle");
  await page.getByLabel("Menu", { exact: true }).click();
  await page.getByText("Recursos", { exact: true }).first().click();
  await page.waitForSelector(".dropdown");
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Conversas", exact: true }).click();
  await page.getByPlaceholder("Buscar conversa").fill("Rafael");
  await page.getByText("Rafael Santos").first().click();
  await page.getByPlaceholder("Digite uma mensagem...").fill("Oi Rafael");
  await page.keyboard.press("Enter");
  await page.waitForSelector(".thread >> text=Oi Rafael");
  await page.locator(".step button").nth(1).click();
  await page.getByText("17h", { exact: true }).click();
  await page.waitForSelector(".ticket >> text=Amanhã, às 17h");
  await page.locator("select").selectOption("1");
  assert.equal(await page.locator(".graph b").innerText(), "299");
  await page.getByText("Ver demonstração").click();
  await page.waitForSelector("dialog img");
  await page.keyboard.press("Escape");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 1400, height: 870 });
  await page.goto(root);
  await page.waitForLoadState("networkidle");
  await page.waitForTimeout(1500);
  await page.getByText("Ver demonstração").click();
  await page.waitForSelector("dialog img");
  await page.waitForTimeout(1700);
  await page.screenshot({ path: "/tmp/nav-tour.png" });
  await page.keyboard.press("Escape");
  await page.locator(".invite").scrollIntoViewIfNeeded();
  await page.waitForTimeout(1800);
  assert.equal(await page.locator(".mark canvas").count(), 1);
  console.log("3D", await page.locator(".mark canvas").count());
  await page.screenshot({ path: "/tmp/nav-end.png" });
  await page.goto(root + "/fluxos/");
  await page.waitForSelector("hyperframes-player");
  await page.waitForTimeout(2400);
  assert.ok(
    await page
      .locator("hyperframes-player")
      .evaluate((p) => p.duration > 0 && p.currentTime > 0),
  );
  console.log(
    "flow",
    await page
      .locator("hyperframes-player")
      .evaluate((p) => [p.duration, p.currentTime]),
  );
  await page.screenshot({ path: "/tmp/nav-flow.png", fullPage: true });
  console.log([...errors]);
  assert.equal(errors.size, 0);
} finally {
  await browser.close();
}
