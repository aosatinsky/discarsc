// La medición de la web: suma visitas y contactos, y muestra el panel.
// Es un Worker aparte ("discarsc-medicion"): si falla, la web sigue igual.
// No guarda IP, navegador ni nada de la persona, solo totales por día.
import { panel } from "./panel";

export interface Fila {
  dia: string;
  evento: string;
  pagina: string;
  detalle: string;
  origen: string;
  equipo: string;
  total: number;
}
interface Consulta {
  bind(...v: unknown[]): Consulta;
  run(): Promise<unknown>;
  all<T>(): Promise<{ results: T[] }>;
}
interface Entorno {
  DB: { prepare(sql: string): Consulta };
  /** SHA-256 de la clave del panel. Está en Cloudflare, no en el repo. */
  CLAVE_HASH: string;
}

const EVENTOS = new Set(["visita", "pagina", "whatsapp", "llamada", "correo", "mapa", "redes"]);
const ORIGENES = new Set(
  "Google,Ficha de Google,Otros buscadores,ChatGPT,Perplexity,Gemini,Copilot,Claude,Instagram,Facebook,WhatsApp,Otros sitios,Directo".split(
    ",",
  ),
);
const ROBOTS = /bot|crawl|spider|headless|lighthouse|preview|monitor|curl|wget|python/i;
/** Tope de renglones distintos por día, por si alguien quiere llenar la base. */
const TOPE = 4000;

/** Fecha en hora de Argentina (UTC-3), hace n días. */
export const dia = (atras = 0) => new Date(Date.now() - 3 * 36e5 - atras * 864e5).toISOString().slice(0, 10);

async function anotar(pedido: Request, env: Entorno) {
  const listo = new Response(null, { status: 204 });
  if (pedido.method !== "POST") return new Response(null, { status: 405 });
  if (pedido.headers.get("Origin") !== "https://discarsc.com.ar") return new Response(null, { status: 403 });
  if (ROBOTS.test(pedido.headers.get("User-Agent") ?? "")) return listo;
  const texto = await pedido.text();
  if (texto.length > 500) return new Response(null, { status: 413 });
  let d: Record<string, unknown>;
  try {
    d = JSON.parse(texto);
  } catch {
    return new Response(null, { status: 400 });
  }
  const { evento, pagina, detalle = "", origen, equipo } = d;
  const valido =
    EVENTOS.has(evento as string) &&
    ORIGENES.has(origen as string) &&
    (equipo === "Celular" || equipo === "Computadora") &&
    typeof pagina === "string" &&
    /^\/(?:[a-z0-9-]{1,80}\/){0,3}$/.test(pagina) &&
    typeof detalle === "string" &&
    /^[\p{L}\d :]{0,50}$/u.test(detalle);
  if (!valido) return new Response(null, { status: 400 });
  await env.DB.prepare(
    `INSERT INTO conteo (dia, evento, pagina, detalle, origen, equipo, total)
     SELECT ?1, ?2, ?3, ?4, ?5, ?6, 1 WHERE (SELECT COUNT(*) FROM conteo WHERE dia = ?1) < ${TOPE}
     ON CONFLICT DO UPDATE SET total = total + 1`,
  )
    .bind(dia(), evento, pagina, detalle, origen, equipo)
    .run();
  return listo;
}

async function clave(texto: string) {
  const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(texto));
  return [...new Uint8Array(h)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

const PRIVADO = {
  "Cache-Control": "private, no-store",
  "X-Robots-Tag": "noindex",
  "Referrer-Policy": "no-referrer",
  "X-Frame-Options": "DENY",
};

async function mostrar(url: URL, pedido: Request, env: Entorno) {
  const pase = url.searchParams.get("clave");
  if (pase) {
    if ((await clave(pase)) !== env.CLAVE_HASH) return new Response("La clave no es correcta.", { status: 403 });
    // Queda guardada en ese navegador y la dirección se ve limpia.
    return new Response(null, {
      status: 303,
      headers: {
        ...PRIVADO,
        Location: "/panel",
        "Set-Cookie": `panel=${pase}; Path=/panel; Max-Age=31536000; HttpOnly; Secure; SameSite=Lax`,
      },
    });
  }
  const galleta = /(?:^|; )panel=([\w-]+)/.exec(pedido.headers.get("Cookie") ?? "")?.[1];
  if (!galleta || (await clave(galleta)) !== env.CLAVE_HASH)
    return new Response("Entrá con el enlace que tiene la clave.", {
      status: 403,
      headers: { ...PRIVADO, "Content-Type": "text/plain; charset=utf-8" },
    });
  const dias = [7, 30, 90].find((n) => String(n) === url.searchParams.get("dias")) ?? 7;
  const { results } = await env.DB.prepare("SELECT * FROM conteo WHERE dia > ?1")
    .bind(dia(dias * 2))
    .all<Fila>();
  return new Response(panel(results, dias, dia), {
    headers: { ...PRIVADO, "Content-Type": "text/html; charset=utf-8" },
  });
}

export default {
  async fetch(pedido: Request, env: Entorno) {
    const url = new URL(pedido.url);
    if (url.pathname === "/medir") return anotar(pedido, env);
    if (url.pathname === "/panel" || url.pathname === "/panel/") return mostrar(url, pedido, env);
    // Cualquier otra dirección que empiece parecido sigue a la web.
    return fetch(pedido);
  },
};
