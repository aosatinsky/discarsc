import { BLOG } from "../datos/blog";
import { CONTACTO, PAYWAY, PRODUCTOS, SOPORTE } from "../datos/paginas";
import { NOSOTROS } from "../datos/nosotros";
import { MOSTRADOR } from "../datos/mostrador";
import { SECTORES } from "../datos/sectores";
import { SOLUCIONES } from "../datos/soluciones";
import { NEGOCIO } from "../datos/negocio";

export const whatsapp = (mensaje: string) =>
  `https://wa.me/${NEGOCIO.whatsappEnlace}?text=${encodeURIComponent(mensaje)}`;

export const ruta = (slug = "") => (slug ? `/${slug}/` : "/");

/** "Cámaras y CCTV" → "cámaras y CCTV", para usar en medio de una frase. */
export const enFrase = (t: string) => (t === "Payway" || /^\p{Lu}{2}/u.test(t) ? t : t[0].toLowerCase() + t.slice(1));

const PAGINAS = [...SOLUCIONES, ...SECTORES, ...MOSTRADOR, PRODUCTOS, SOPORTE, PAYWAY, NOSOTROS, BLOG, CONTACTO];
export const pagina = (slug: string) => {
  const p = PAGINAS.find((x) => x.slug === slug);
  if (!p) throw new Error(`No existe la página "${slug}"`);
  return p;
};
