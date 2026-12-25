import { NEGOCIO } from "../datos/negocio";
import { $ } from "./util";

// Cuenta visitas y contactos, sin cookies ni datos de la persona. Lo recibe
// medicion/servidor.ts y se ve en /panel. En las pruebas y en local no cuenta.

type Evento = "visita" | "pagina" | "whatsapp" | "llamada" | "correo" | "mapa" | "redes";

const BUSCADORES: [RegExp, string][] = [
  [/chatgpt|openai/, "ChatGPT"],
  [/perplexity/, "Perplexity"],
  [/gemini|bard\.google/, "Gemini"],
  [/copilot/, "Copilot"],
  [/claude/, "Claude"],
  [/ficha/, "Ficha de Google"],
  [/google/, "Google"],
  [/bing|duckduckgo|yahoo|ecosia/, "Otros buscadores"],
  [/instagram/, "Instagram"],
  [/facebook|^fb$/, "Facebook"],
  [/whatsapp|wa\.me/, "WhatsApp"],
];

/** De dónde llegó: primero la marca del enlace (utm_source) y después la página anterior. */
function procedencia() {
  const marca = new URLSearchParams(location.search).get("utm_source")?.toLowerCase();
  let anterior = "";
  try {
    anterior = new URL(document.referrer).hostname;
  } catch {
    // Sin página anterior.
  }
  if (anterior === location.hostname) anterior = "";
  const pista = marca || anterior;
  if (!pista) return "Directo";
  return BUSCADORES.find(([patron]) => patron.test(pista))?.[1] ?? "Otros sitios";
}

/** Se guarda solo la palabra ("Google") y se borra al cerrar la pestaña. */
function origen() {
  try {
    const guardado = sessionStorage.getItem("origen");
    if (guardado) return { nombre: guardado, nueva: false };
    const nombre = procedencia();
    sessionStorage.setItem("origen", nombre);
    return { nombre, nueva: true };
  } catch {
    return { nombre: procedencia(), nueva: !document.referrer.includes(location.hostname) };
  }
}

function tipo(enlace: HTMLAnchorElement): Evento | undefined {
  const { href } = enlace;
  if (href.startsWith("https://wa.me/")) return "whatsapp";
  if (href.startsWith("tel:")) return "llamada";
  if (href.startsWith("mailto:")) return "correo";
  if (href === NEGOCIO.mapa) return "mapa";
  if (href.startsWith(NEGOCIO.instagram) || href.startsWith(NEGOCIO.facebook)) return "redes";
}

/** Qué botón tocó, para saber cuáles sirven. */
function lugar(enlace: HTMLElement) {
  const rubro = enlace.closest(".rub");
  if (rubro) return `Producto: ${$("h3", rubro)?.textContent?.trim() ?? ""}`;
  const portada = enlace.closest(".por");
  if (portada) return `Portada: ${$('.por__r [aria-pressed="true"]', portada)?.textContent?.trim() ?? "general"}`;
  if (enlace.closest(".wsp")) return "Botón flotante";
  if (enlace.closest("[data-arm]")) return "Armá tu consulta";
  if (enlace.closest(".cab")) return "Menú";
  if (enlace.closest(".foot")) return "Pie";
  return "En la página";
}

export function medir() {
  let propia = false;
  try {
    propia = !!localStorage.getItem("no-medir");
  } catch {
    // Sin acceso: se cuenta igual.
  }
  if (propia || navigator.webdriver || `https://${location.hostname}` !== NEGOCIO.url) return;

  const equipo = matchMedia("(max-width: 860px)").matches ? "Celular" : "Computadora";
  const { nombre, nueva } = origen();
  // Una dirección que no existe se cuenta aparte.
  const pagina = $("[data-404]") ? "/404/" : location.pathname;
  const mandar = (evento: Evento, detalle = "") =>
    navigator.sendBeacon("/medir", JSON.stringify({ evento, pagina, detalle, origen: nombre, equipo }));

  const contar = () => {
    if (nueva) mandar("visita");
    mandar("pagina");
  };
  // Chrome a veces carga la página antes de que la persona entre.
  if ((document as { prerendering?: boolean }).prerendering)
    document.addEventListener("prerenderingchange", contar, { once: true });
  else contar();

  document.addEventListener(
    "click",
    (e) => {
      const enlace = (e.target as Element).closest?.<HTMLAnchorElement>("a[href]");
      const evento = enlace && tipo(enlace);
      if (enlace && evento) mandar(evento, lugar(enlace));
    },
    { capture: true },
  );
}
