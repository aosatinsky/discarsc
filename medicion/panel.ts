// El panel: una página armada en el momento con los totales de la base.
import { SECTORES } from "../src/datos/sectores";
import { SOLUCIONES } from "../src/datos/soluciones";
import type { Fila } from "./servidor";

const CONTACTO = new Set(["whatsapp", "llamada", "correo"]);
const NOMBRES: Record<string, string> = { whatsapp: "WhatsApp", llamada: "Llamadas", correo: "Correo" };
const n = (v: number) => v.toLocaleString("es-AR");
const limpio = (t: string) => t.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const corta = (d: string) => `${Number(d.slice(8))}/${Number(d.slice(5, 7))}`;
const PAGINAS: Record<string, string> = {
  "/": "Portada",
  "/404/": "Página que no existe",
  "/quienes-somos/": "Quiénes somos",
  "/soporte-tecnico/": "Soporte técnico",
  ...Object.fromEntries([...SOLUCIONES, ...SECTORES].map((s) => [`/${s.slug}/`, s.nombre])),
};
const TILDES: Record<string, string> = {
  camara: "cámara",
  camaras: "cámaras",
  electrico: "eléctrico",
  senal: "señal",
  tension: "tensión",
  que: "qué",
  ups: "UPS",
};
const nombrePagina = (p: string) => {
  if (PAGINAS[p]) return PAGINAS[p];
  const palabras = p.split("/").filter(Boolean).pop()!.split("-");
  const t = palabras.map((x) => TILDES[x] ?? x).join(" ");
  return (p.startsWith("/blog/") && p !== "/blog/" ? "Guía: " : "") + t.charAt(0).toUpperCase() + t.slice(1);
};

const sumar = (filas: Fila[], si: (f: Fila) => boolean) => filas.reduce((t, f) => t + (si(f) ? f.total : 0), 0);
const agrupar = (filas: Fila[], por: (f: Fila) => string) => {
  const m = new Map<string, number>();
  filas.forEach((f) => m.set(por(f), (m.get(por(f)) ?? 0) + f.total));
  return m;
};

const cambio = (ahora: number, antes: number, dias: number, completo: boolean) => {
  if (!completo) return "Todavía no hay un período anterior para comparar";
  if (ahora === antes) return `Igual que los ${dias} días anteriores`;
  return `${n(Math.abs(ahora - antes))} ${ahora > antes ? "más" : "menos"} que los ${dias} días anteriores`;
};

function barras(titulo: string, color: string, serie: [string, number][], unidad: string) {
  const max = Math.max(...serie.map(([, v]) => v));
  const techo = Math.max(4, max);
  const cada = Math.ceil(serie.length / 7);
  const pico = max ? serie.findIndex(([, v]) => v === max) : -1;
  return `<figure><figcaption>${titulo}</figcaption>
<div class="bar" role="img" aria-label="${titulo}. El máximo fue ${n(max)}. El detalle está en la tabla de abajo.">
${serie
  .map(
    ([d, v], i) =>
      `<div tabindex="0" data-t="${corta(d)}: ${n(v)} ${unidad}"><i style="height:${((v / techo) * 100).toFixed(2)}%;background:${color}">${
        i === pico ? `<b>${n(v)}</b>` : ""
      }</i><span>${(serie.length - 1 - i) % cada === 0 ? corta(d) : ""}</span></div>`,
  )
  .join("")}
</div></figure>`;
}

function tabla(titulo: string, columnas: string[], filas: [string, ...number[]][], vacio: string) {
  if (!filas.length) return `<section><h2>${titulo}</h2><p class="nada">${vacio}</p></section>`;
  return `<section><h2>${titulo}</h2><table><thead><tr>${columnas
    .map((c, i) => `<th${i ? ' class="nu"' : ""}>${c}</th>`)
    .join("")}</tr></thead><tbody>${filas
    .map(([a, ...v]) => `<tr><td>${limpio(a)}</td>${v.map((x) => `<td class="nu">${n(x)}</td>`).join("")}</tr>`)
    .join("")}</tbody></table></section>`;
}

export function panel(todo: Fila[], dias: number, dia: (atras?: number) => string) {
  const desde = dia(dias - 1);
  const filas = todo.filter((f) => f.dia >= desde);
  const antes = todo.filter((f) => f.dia < desde);
  const esContacto = (f: Fila) => CONTACTO.has(f.evento);
  const visitas = sumar(filas, (f) => f.evento === "visita");
  const contactos = sumar(filas, esContacto);
  const completo = todo.some((f) => f.dia <= dia(dias * 2 - 1));
  const lista = Array.from({ length: dias }, (_, i) => dia(dias - 1 - i));
  const serie = (si: (f: Fila) => boolean) => {
    const m = agrupar(filas.filter(si), (f) => f.dia);
    return lista.map((d): [string, number] => [d, m.get(d) ?? 0]);
  };
  const porDia = { v: serie((f) => f.evento === "visita"), c: serie(esContacto) };

  /** Une dos conteos en una tabla: [nombre, a, b], ordenada por contactos y después por vistas. */
  const cruce = (clave: (f: Fila) => string, vista: string, tope = 12) => {
    const a = agrupar(
      filas.filter((f) => f.evento === vista),
      clave,
    );
    const b = agrupar(filas.filter(esContacto), clave);
    return [...new Set([...a.keys(), ...b.keys()])]
      .map((k): [string, number, number] => [k, a.get(k) ?? 0, b.get(k) ?? 0])
      .sort((x, y) => y[2] - x[2] || y[1] - x[1])
      .slice(0, tope);
  };
  const simple = (m: Map<string, number>, tope = 12) => [...m].sort((x, y) => y[1] - x[1]).slice(0, tope);
  const tipos = agrupar(filas.filter(esContacto), (f) => NOMBRES[f.evento]);
  const productos = agrupar(
    filas.filter((f) => f.detalle.startsWith("Producto: ")),
    (f) => f.detalle.slice(10),
  );
  const botones = agrupar(
    filas.filter((f) => esContacto(f) && !f.detalle.startsWith("Producto: ")),
    (f) => f.detalle || "En la página",
  );

  return `<!doctype html><html lang="es-AR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>Panel de la web de Discar</title><link rel="icon" type="image/svg+xml" href="/img/icono-discar.svg">
<style>
@font-face{font-family:AE;src:url(/fonts/Archivo-ancha.woff2) format("woff2");font-weight:600 900}
@font-face{font-family:A;src:url(/fonts/Archivo-texto.woff2) format("woff2");font-weight:400 800}
*{box-sizing:border-box}body{margin:0;background:#f1f1ef;color:#1a1718;font:400 17px/1.45 A,Arial,sans-serif}
main,header>div{max-width:1080px;margin:auto;padding:0 max(4vw,18px)}
header{background:#fff;border-bottom:5px solid #e4312a;padding:16px 0}header>div{display:flex;flex-wrap:wrap;gap:14px 24px;align-items:center;justify-content:space-between}
header img{width:170px;display:block}nav{display:flex;gap:4px}
nav a{padding:11px 18px 11px 14px;border-radius:0 99px 99px 0;color:inherit;text-decoration:none;font-weight:600}nav a[aria-current]{background:#1a1718;color:#fff}
a:focus-visible,.bar div:focus-visible{outline:3px solid #1a1718;outline-offset:2px}
h1,h2,figcaption{font-family:AE,Arial,sans-serif;font-weight:800;letter-spacing:-.015em;margin:0}h1{font-size:clamp(28px,4vw,40px);line-height:1.08;margin:34px 0 22px}h2,figcaption{font-size:20px;line-height:1.2}
.tres{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.tres>div,section,figure{background:#fff;padding:22px 22px 24px;border-radius:0 0 36px 0;margin:0}
.tres strong{display:block;font:800 46px/1 AE,Arial,sans-serif;letter-spacing:-.03em;margin:10px 0 8px}.tres small{color:#625e5f;font-size:15px;display:block}
.dos{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin-top:16px;align-items:start}
.bar{display:flex;align-items:flex-end;height:200px;gap:2px;margin-top:40px;padding-bottom:26px;position:relative}
.bar::after{content:"";position:absolute;left:0;right:0;bottom:26px;height:1px;background:#d8d6d3}
.bar div{flex:1;min-width:0;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;position:relative}
.bar i{display:block;position:relative;width:100%;max-width:24px;border-radius:0 4px 0 0}.bar div:hover i{opacity:.75}
.bar b{position:absolute;bottom:100%;left:50%;transform:translateX(-50%);font:600 14px/1.5 A,Arial,sans-serif}.bar div:hover b,.bar div:focus b{visibility:hidden}.bar span{position:absolute;top:calc(100% + 6px);font-size:14px;color:#625e5f;white-space:nowrap}
.bar div:hover::before,.bar div:focus::before{content:attr(data-t);position:absolute;bottom:calc(100% + 2px);left:50%;transform:translateX(-50%);background:#1a1718;color:#fff;font-size:14px;padding:5px 10px;white-space:nowrap;z-index:2}
.bar div:first-child::before{left:0!important;transform:none!important}.bar div:last-child::before{left:auto!important;right:0;transform:none!important}
table{width:100%;border-collapse:collapse;margin-top:14px;font-size:16px}th{font-weight:600;font-size:14px;color:#625e5f}th,td{text-align:left;padding:9px 0;border-bottom:1px solid #d8d6d3;overflow-wrap:anywhere}
.nu{text-align:right;padding-left:14px;white-space:nowrap;font-variant-numeric:tabular-nums}.nada{color:#625e5f;margin:12px 0 0}
details{background:#fff;margin-top:16px;padding:16px 22px}summary{cursor:pointer;font-weight:600}.nota{color:#625e5f;font-size:15px;max-width:44em;margin:26px 0 60px}
@media(max-width:760px){.tres,.dos{grid-template-columns:minmax(0,1fr)}h1{margin-top:26px}}
</style></head><body>
<header><div><a href="/"><img src="/img/discar.svg" alt="Discar, ir a la web"></a><nav aria-label="Período">${[
    7, 30, 90,
  ]
    .map((d) => `<a href="/panel?dias=${d}"${d === dias ? ' aria-current="page"' : ""}>${d} días</a>`)
    .join("")}</nav></div></header>
<main><h1>Así viene la web</h1>
<div class="tres">
<div>Visitas<strong>${n(visitas)}</strong><small>${cambio(
    visitas,
    sumar(antes, (f) => f.evento === "visita"),
    dias,
    completo,
  )}</small></div>
<div>Contactos<strong>${n(contactos)}</strong><small>${cambio(contactos, sumar(antes, esContacto), dias, completo)}</small></div>
<div>De cada 100 visitas, contactan<strong>${visitas ? Math.round((contactos / visitas) * 100) : "–"}</strong><small>${
    Object.values(NOMBRES)
      .filter((k) => tipos.has(k))
      .map((k) => `${k}: ${n(tipos.get(k)!)}`)
      .join(" · ") || "Sin contactos en estos días"
  }</small></div></div>
<div class="dos">${barras("Visitas por día", "#1a1718", porDia.v, "visitas")}${barras("Contactos por día", "#e4312a", porDia.c, "contactos")}</div>
<div class="dos">
${tabla(
  "Qué páginas traen contactos",
  ["Página", "Vistas", "Contactos"],
  cruce((f) => nombrePagina(f.pagina), "pagina"),
  "Todavía no hay vistas.",
)}
${tabla(
  "De dónde llegan",
  ["Origen", "Visitas", "Contactos"],
  cruce((f) => f.origen, "visita"),
  "Todavía no hay visitas.",
)}
${tabla("Qué botón tocaron", ["Botón", "Contactos"], simple(botones), "Todavía no tocó nadie.")}
${tabla("Qué productos consultan", ["Rubro", "Consultas"], simple(productos), "Aparecen cuando alguien toca Consultar en un rubro.")}
${tabla(
  "Con qué entran",
  ["Equipo", "Visitas", "Contactos"],
  cruce((f) => f.equipo, "visita"),
  "Todavía no hay visitas.",
)}
${tabla(
  "Otros toques",
  ["Enlace", "Veces"],
  simple(
    agrupar(
      filas.filter((f) => f.evento === "mapa" || f.evento === "redes"),
      (f) => (f.evento === "mapa" ? "Cómo llegar (mapa)" : "Instagram o Facebook"),
    ),
  ),
  "El mapa y las redes, cuando alguien los toque.",
)}
</div>
<details><summary>Ver los números día por día</summary><table><thead><tr><th>Día</th><th class="nu">Visitas</th><th class="nu">Contactos</th></tr></thead><tbody>${porDia.v
    .map(
      ([d, v], i) => `<tr><td>${corta(d)}</td><td class="nu">${n(v)}</td><td class="nu">${n(porDia.c[i][1])}</td></tr>`,
    )
    .reverse()
    .join("")}</tbody></table></details>
<p class="nota">Un contacto es alguien que tocó WhatsApp, el teléfono o el correo. No asegura que haya mandado el mensaje. No se guardan datos de las personas, y este navegador ya no se cuenta.</p>
</main><script>try{localStorage.setItem("no-medir","1")}catch{}</script></body></html>`;
}
