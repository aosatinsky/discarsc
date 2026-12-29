// Genera public/compartir/*.jpg: la imagen que aparece al compartir cada página
// por WhatsApp, Facebook o X. Se corre a mano cuando cambia un título o una foto:
//   npm run build && npx serve dist -l 4400    (en otra terminal)
//   npx -y -p playwright node herramientas/compartir.mjs
// Para generar solo algunas: SOLO=blog node herramientas/compartir.mjs
import { mkdirSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";

const { chromium } = createRequire(import.meta.url)("playwright");
const BASE = process.env.BASE ?? "http://localhost:4400";
const logo = readFileSync(new URL("./logo-sobre-rojo.svg", import.meta.url), "utf8");
const recorte = (nombre) =>
  `data:image/webp;base64,${readFileSync(new URL(`../src/assets/equipos/${nombre}.webp`, import.meta.url), "base64")}`;
const CORTOS = {
  "": "Si tiene cable, pila o señal, es lo nuestro",
  payway: "Cobrá con tarjeta en tu negocio",
  productos: "Electrónica en\u00a0Tucumán, hasta pilas",
};
const PIE = { payway: "Tucumán, Salta, Jujuy, Catamarca y La Rioja" };
const EQUIPO = { productos: "inalambrico", contacto: "telefono" };

const mapa = await (await fetch(`${BASE}/sitemap.xml`)).text();
const slugs = [...mapa.matchAll(/<loc>https:\/\/[^/]+\/([^<]*?)\/?<\/loc>/g)]
  .map((m) => m[1])
  .filter((s) => !process.env.SOLO || s.startsWith(process.env.SOLO));
mkdirSync(new URL("../public/compartir/blog", import.meta.url), { recursive: true });
const nav = await chromium.launch();
const ctx = await nav.newContext({ viewport: { width: 1200, height: 630 }, reducedMotion: "reduce" });

await Promise.all(
  slugs.map(async (slug) => {
    const p = await ctx.newPage();
    await p.goto(`${BASE}/${slug ? `${slug}/` : ""}`);
    await p.evaluate(
      ({ logo, titulo, equipo, suelto, pie }) => {
        const dibujo = document
          .querySelector("main .edi, main .treinta, main .d-ventana, main .pw-hero .pw-logo")
          ?.cloneNode(true);
        const texto = titulo ?? document.querySelector("h1").textContent.trim();
        const clase = dibujo?.classList.contains("edi")
          ? "e"
          : dibujo?.classList.contains("treinta")
            ? "t"
            : dibujo?.classList.contains("pw-logo")
              ? "p"
              : "v";
        document.body.innerHTML = `<style>
          body{margin:0;width:1200px;height:630px;overflow:hidden;background:#e4312a!important;color:#fff!important;position:relative}
          .lo{position:absolute;left:56px;top:50px;width:430px}.lo svg{display:block;width:100%;height:auto}
          .ti{position:absolute;left:56px;top:168px;width:610px;height:340px;display:flex;align-items:center}
          .ti h1{font-size:82px!important;line-height:1.02;text-wrap:balance;margin:0}
          .di{position:absolute;left:56px;bottom:44px;font:700 27px var(--font-texto);margin:0}
          .fi{position:absolute;right:0;top:0;width:520px;height:630px}
          .fi.v .d-ventana{position:absolute;left:30px;top:66px;width:500px}.fi .d-ventana__a{fill:var(--led)!important}
          .fi.v .d-ventana__d:not(.foto){background:#fff}.fi .por__f,.fi .por__l{display:none}.fi .por__p img{transform:none!important}.fi .d-ventana .sale{transform:none!important}
          .fi.e .edi{position:absolute;left:26px;top:36px;width:440px;max-width:none;margin:0}
          .fi.t .treinta{position:absolute;left:-40px;top:178px;width:560px}
          .fi.p{background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:56px}.fi.p img:first-child{width:320px}
          .suelto{position:absolute;left:30px;top:66px;width:440px;height:498px;background:#fff;border-radius:0 249px 249px 0}
          .suelto img{position:absolute;left:8%;top:8%;width:76%;height:84%;object-fit:contain}
        </style><div class="lo">${logo}</div><div class="ti"><h1></h1></div><p class="di">${pie}</p><div class="fi ${clase}"></div>`;
        const h1 = document.querySelector("h1");
        h1.textContent = texto;
        const fi = document.querySelector(".fi");
        if (equipo || !dibujo) fi.innerHTML = `<div class="suelto"><img src="${suelto}"></div>`;
        else if (clase === "p")
          fi.innerHTML = `<img src="/img/payway/logo.svg"><img class="pw-foto" src="/img/payway/terminal.webp">`;
        else fi.append(dibujo);
        for (let t = 82; t > 44 && (h1.offsetHeight > 340 || h1.scrollWidth > 612); t -= 2)
          h1.style.setProperty("font-size", `${t}px`, "important");
      },
      {
        logo,
        titulo: CORTOS[slug],
        equipo: EQUIPO[slug],
        suelto: recorte(EQUIPO[slug] ?? "camara"),
        pie: PIE[slug] ?? "Córdoba 429, San Miguel de Tucumán",
      },
    );
    await p.evaluate(() =>
      Promise.all([
        document.fonts.ready,
        ...[...document.images].map((i) => ((i.loading = "eager"), i.decode().catch(() => {}))),
      ]),
    );
    await p.waitForTimeout(300);
    await p.screenshot({
      path: new URL(`../public/compartir/${slug || "inicio"}.jpg`, import.meta.url).pathname,
      type: "jpeg",
      quality: 84,
    });
    await p.close();
  }),
);
await nav.close();
console.log(`${slugs.length} imágenes`);
