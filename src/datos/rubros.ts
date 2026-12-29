// Rubros del mostrador, sin modelos, precios ni stock.
// Cuando haya tienda online, cada rubro puede enlazar a su categoría.
// Los primeros ocho salen en la portada. Que el total sea múltiplo de cuatro.
import type { Rubro } from "./tipos";

export const RUBROS: Rubro[] = [
  {
    equipo: "inalambrico",
    nombre: "Teléfonos",
    texto: "Inalámbricos, de mesa, con teclas grandes, con chip y repuestos.",
    pagina: "telefonos",
  },
  {
    equipo: "radio",
    nombre: "Radios y handies",
    texto: "Para seguridad, obras, eventos y campo. Los programamos.",
    pagina: "radios-y-handies",
  },
  {
    equipo: "cables",
    nombre: "Cables y fichas",
    texto: "De red, teléfono, audio, video, USB y para cámaras.",
  },
  {
    equipo: "ventilador",
    nombre: "Ventiladores y calor",
    texto: "Ventiladores, climatizadores, caloventores y estufas, según la temporada.",
  },
  {
    equipo: "luz",
    nombre: "Iluminación led",
    texto: "Paneles, focos, apliques, linternas y luces de emergencia.",
    pagina: "iluminacion",
  },
  {
    equipo: "energia",
    nombre: "Energía y pilas",
    texto: "UPS, estabilizadores, protectores, zapatillas y pilas.",
    pagina: "ups-y-estabilizadores",
  },
  {
    equipo: "compu",
    nombre: "Computación",
    texto: "Monitores, teclados, mouse, memorias y cargadores.",
  },
  {
    equipo: "hogar",
    nombre: "Hogar inteligente",
    texto: "Interruptores, enchufes y luces que manejás con el celular.",
    pagina: "hogar-inteligente",
  },
  {
    equipo: "domo",
    nombre: "Cámaras",
    texto: "Para instalar vos o que las instalemos nosotros.",
    pagina: "camaras-de-seguridad",
  },
  {
    equipo: "monitor",
    nombre: "Porteros",
    texto: "Kits completos, teléfonos internos y cerraduras.",
    pagina: "porteros-electricos",
  },
  {
    equipo: "alarma",
    nombre: "Alarmas",
    texto: "Inalámbricas y cableadas, con sensores y sirena.",
    pagina: "alarmas",
  },
  {
    equipo: "router",
    nombre: "Redes y wifi",
    texto: "Routers, repetidores, switches y accesorios.",
    pagina: "redes-y-wifi",
  },
  {
    equipo: "cerradura",
    nombre: "Cerraduras inteligentes",
    texto: "Con huella, clave o tarjeta. También las instalamos.",
    pagina: "cerraduras-inteligentes",
  },
  {
    equipo: "solar",
    nombre: "Luces solares",
    texto: "Reflectores y estacas para patios y entradas, sin cables.",
    pagina: "iluminacion",
  },
  {
    equipo: "luminaria",
    nombre: "Luminarias para obras",
    texto: "Para calles, predios y loteos, por mayor.",
    pagina: "iluminacion",
  },
  {
    equipo: "comercio",
    nombre: "Comercio y oficina",
    texto: "Contadoras de billetes, calculadoras e intercomunicadores de ventanilla.",
  },
];

/** La lista larga del popurrí. Salió de la tienda anterior y del Instagram del local. */
export const POPURRI = [
  "Teléfonos inalámbricos",
  "Handies",
  "Luces led",
  "Reflectores solares",
  "Cables de red",
  "Ventiladores de pie",
  "Climatizadores",
  "Cargadores",
  "Auriculares",
  "Parlantes",
  "Linternas",
  "Zapatillas",
  "Estabilizadores",
  "Protectores de tensión",
  "Teclados y mouse",
  "Monitores",
  "Soportes de TV",
  "Antenas",
  "Timbres inalámbricos",
  "Luces de emergencia",
  "Cables de audio y video",
  "Relojes inteligentes",
  "Cerraduras con huella",
  "Interruptores inteligentes",
  "Caloventores y estufas",
  "Calculadoras",
  "Contadoras de billetes",
  "Herramientas",
  "Fichas y fuentes",
  "Pilas",
];
