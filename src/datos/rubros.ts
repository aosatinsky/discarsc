// Rubros del mostrador, sin modelos, precios ni stock.
// Cuando haya tienda online, cada rubro puede enlazar a su categoría.
// Los primeros ocho salen en la portada. Que el total sea múltiplo de cuatro.
import type { Rubro } from "./tipos";

export const RUBROS: Rubro[] = [
  {
    equipo: "inalambrico",
    nombre: "Teléfonos",
    texto: "Inalámbricos, de mesa, con teclas grandes, con chip y repuestos.",
  },
  {
    equipo: "radio",
    nombre: "Radios y handies",
    texto: "Para seguridad, obras, eventos y campo. Los programamos.",
  },
  {
    equipo: "cables",
    nombre: "Cables y fichas",
    texto: "De red, teléfono, audio, video, USB y para cámaras.",
  },
  {
    equipo: "ventilador",
    nombre: "Ventiladores y calor",
    texto: "Ventiladores de pie, caloventores y más, según la temporada.",
  },
  {
    equipo: "luz",
    nombre: "Iluminación led",
    texto: "Focos, apliques, linternas y luces de emergencia.",
  },
  {
    equipo: "energia",
    nombre: "Energía y pilas",
    texto: "UPS, estabilizadores, protectores, zapatillas y pilas.",
  },
  {
    equipo: "compu",
    nombre: "Computación",
    texto: "Monitores, teclados, mouse, memorias y cargadores.",
  },
  {
    equipo: "hogar",
    nombre: "Hogar inteligente",
    texto: "Cerraduras, enchufes y luces que manejás con el celular.",
  },
  {
    equipo: "domo",
    nombre: "Cámaras",
    texto: "Para instalar vos o que las instalemos nosotros.",
  },
  {
    equipo: "monitor",
    nombre: "Porteros",
    texto: "Kits completos, teléfonos internos y cerraduras.",
  },
  {
    equipo: "alarma",
    nombre: "Alarmas",
    texto: "Inalámbricas y cableadas, con sensores y sirena.",
  },
  {
    equipo: "router",
    nombre: "Redes y wifi",
    texto: "Routers, repetidores, switches y accesorios.",
  },
];

/** La lista larga del popurrí. Todo esto se vendía en la tienda anterior. */
export const POPURRI = [
  "Teléfonos inalámbricos",
  "Handies",
  "Luces led",
  "Cables de red",
  "Ventiladores de pie",
  "Cargadores",
  "Auriculares",
  "Parlantes",
  "Linternas",
  "Zapatillas",
  "Estabilizadores",
  "Teclados y mouse",
  "Monitores",
  "Soportes de TV",
  "Antenas",
  "Timbres inalámbricos",
  "Luces de emergencia",
  "Cables de audio y video",
  "Relojes inteligentes",
  "Caloventores",
  "Herramientas",
  "Fichas y fuentes",
  "Pilas",
];
