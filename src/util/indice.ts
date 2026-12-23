import { SEO_INICIO } from "../datos/inicio";
import { NEGOCIO } from "../datos/negocio";
import { CONTACTO, PAYWAY, PRODUCTOS, SOPORTE } from "../datos/paginas";
import { NOSOTROS } from "../datos/nosotros";
import { SECTORES } from "../datos/sectores";
import { SOLUCIONES } from "../datos/soluciones";
import { ruta } from "./enlaces";

/** Todas las páginas públicas, para sitemap.xml y llms.txt. */
export const INDICE = [
  { slug: "", seo: SEO_INICIO },
  ...SOLUCIONES,
  ...SECTORES,
  PRODUCTOS,
  SOPORTE,
  PAYWAY,
  NOSOTROS,
  CONTACTO,
].map(({ slug, seo }) => ({ url: NEGOCIO.url + ruta(slug), ...seo }));
