// Rubros del mostrador, sin modelos, precios ni stock.
// Cuando haya tienda online, cada rubro puede enlazar a su categoría.
import type { Rubro } from "./tipos";

export const RUBROS: Rubro[] = [
  {
    equipo: "inalambrico",
    nombre: "Telefonía",
    texto: "Inalámbricos, de mesa, IP, con teclas grandes y accesorios.",
  },
  {
    equipo: "radio",
    nombre: "Radios y handies",
    texto: "Para seguridad, obras, eventos y campo. Los programamos.",
  },
  {
    equipo: "alarma",
    nombre: "Alarmas",
    texto: "Inalámbricas y cableadas, con sensores y sirena.",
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
    equipo: "router",
    nombre: "Redes y wifi",
    texto: "Routers, repetidores, switches y cables.",
  },
  {
    equipo: "compu",
    nombre: "Accesorios",
    texto: "Cargadores, memorias, pilas, iluminación led y más.",
  },
];
