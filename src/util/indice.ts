import { BLOG } from "../datos/blog";
import { SEO_INICIO } from "../datos/inicio";
import { ACTUALIZADO, NEGOCIO } from "../datos/negocio";
import { CONTACTO, PAYWAY, PRODUCTOS, SOPORTE } from "../datos/paginas";
import { NOSOTROS } from "../datos/nosotros";
import { MOSTRADOR } from "../datos/mostrador";
import { SECTORES } from "../datos/sectores";
import { SOLUCIONES } from "../datos/soluciones";
import { diaISO, notas, revisada, rutaNota } from "./blog";
import { ruta } from "./enlaces";

/** Todas las páginas fijas, para sitemap.xml y llms.txt. */
export const INDICE = [
  { slug: "", seo: SEO_INICIO },
  ...SOLUCIONES,
  ...SECTORES,
  PRODUCTOS,
  ...MOSTRADOR,
  SOPORTE,
  PAYWAY,
  NOSOTROS,
  CONTACTO,
].map(({ slug, seo }) => ({ url: NEGOCIO.url + ruta(slug), fecha: ACTUALIZADO, ...seo }));

/** Las notas del blog y su portada, con la fecha de cada una. */
export const indiceBlog = async () => {
  const lista = await notas();
  const guias = lista.map((n) => ({
    url: NEGOCIO.url + rutaNota(n),
    fecha: diaISO(revisada(n)),
    titulo: n.data.titulo,
    descripcion: n.data.descripcion,
  }));
  const ultima =
    guias
      .map((g) => g.fecha)
      .sort()
      .at(-1) ?? ACTUALIZADO;
  return [{ url: NEGOCIO.url + ruta(BLOG.slug), fecha: ultima, ...BLOG.seo }, ...guias];
};
