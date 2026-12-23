// Revisa el sitio ya compilado (dist/). Se corre después de compilar:
//   npm run build && npm run revisar
// También corre en cada pull request. Si algo falla, dice qué y dónde.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const DIST = fileURLToPath(new URL("../dist", import.meta.url));
const SITIO = "https://discarsc.com.ar";
if (!existsSync(DIST)) {
  console.error("Falta dist/. Corré antes: npm run build");
  process.exit(1);
}

const fallas = [];
const falla = (donde, que) => fallas.push(`${donde}: ${que}`);
const existe = (ruta) => existsSync(join(DIST, decodeURI(ruta), ruta.endsWith("/") ? "index.html" : ""));
const texto = (t) => t.replaceAll("&amp;", "&").replaceAll("&quot;", '"').replaceAll("&#39;", "'");

const paginas = readdirSync(DIST, { recursive: true })
  .filter((f) => f.endsWith("index.html"))
  .map((f) => `/${relative("", f).split(sep).join("/").replace("index.html", "")}`);

const enSitemap = readFileSync(join(DIST, "sitemap.xml"), "utf8");
const titulos = new Map();

for (const ruta of paginas) {
  const html = readFileSync(join(DIST, ruta, "index.html"), "utf8");
  const dato = (patron) => texto(html.match(patron)?.[1] ?? "");

  const titulo = dato(/<title>([^<]*)<\/title>/);
  const descripcion = dato(/<meta name="description" content="([^"]*)"/);
  if (!titulo || titulo.length > 62) falla(ruta, `el título tiene ${titulo.length} caracteres (de 1 a 62)`);
  if (!descripcion || descripcion.length > 158)
    falla(ruta, `la descripción tiene ${descripcion.length} caracteres (de 1 a 158)`);
  if (titulos.has(titulo)) falla(ruta, `repite el título de ${titulos.get(titulo)}`);
  titulos.set(titulo, ruta);

  const h1 = html.match(/<h1[\s>]/g)?.length ?? 0;
  if (h1 !== 1) falla(ruta, `tiene ${h1} h1 y tiene que haber uno solo`);
  if (dato(/<link rel="canonical" href="([^"]*)"/) !== SITIO + ruta) falla(ruta, "la dirección canónica no coincide");
  if (!enSitemap.includes(`<loc>${SITIO}${ruta}</loc>`)) falla(ruta, "no está en sitemap.xml (src/util/indice.ts)");

  const compartir = dato(/<meta property="og:image" content="([^"]*)"/).replace(SITIO, "");
  if (!compartir || !existe(compartir)) falla(ruta, `falta su imagen para compartir (public${compartir})`);

  for (const [img] of html.matchAll(/<img\b[^>]*>/g))
    if (!/\salt[=\s>]/.test(img)) falla(ruta, `imagen sin alt: ${img}`);
  for (const enlace of new Set([...html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)].map((m) => m[1])))
    if (!existe(enlace)) falla(ruta, `enlace roto a ${enlace}`);

  try {
    JSON.parse(dato(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/));
  } catch {
    falla(ruta, "los datos estructurados no son un JSON válido");
  }
}

// En Cloudflare una redirección le gana a una página que existe: la deja inaccesible sin dar error.
const reglas = readFileSync(join(DIST, "_redirects"), "utf8")
  .split("\n")
  .filter((l) => l.trim() && !l.startsWith("#"))
  .map((l) => {
    const [origen, destino] = l.trim().split(/\s+/);
    const patron = origen
      .replace(/[.+?^${}()|[\]\\]/g, "\\$&")
      .replaceAll("*", ".*")
      .replace(/:\w+/g, "[^/]+");
    return { origen, destino, patron: new RegExp(`^${patron}$`) };
  });
for (const { origen, destino, patron } of reglas) {
  for (const ruta of paginas) if (patron.test(ruta)) falla("_redirects", `${origen} tapa la página ${ruta}`);
  if (!destino.startsWith("/") || destino.includes(":")) continue;
  if (!existe(destino)) falla("_redirects", `${origen} lleva a ${destino}, que no existe`);
}

if (fallas.length) {
  console.error(`${fallas.length} cosas para corregir:\n- ${fallas.join("\n- ")}`);
  process.exit(1);
}
console.log(`Todo bien: ${paginas.length} páginas y ${reglas.length} redirecciones revisadas.`);
