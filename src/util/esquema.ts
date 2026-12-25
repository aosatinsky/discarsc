import { HORARIOS, NEGOCIO } from "../datos/negocio";
import type { Pregunta, Solucion } from "../datos/tipos";

const DIAS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const LOCAL = `${NEGOCIO.url}/#local`;
const ZONA = "Tucumán, Argentina";

const horarios = () => {
  const turnos = new Map<string, string[]>();
  HORARIOS.forEach((dia, i) =>
    dia.forEach((t) => turnos.set(t.join("-"), [...(turnos.get(t.join("-")) ?? []), DIAS[i]])),
  );
  return [...turnos].map(([t, dias]) => {
    const [opens, closes] = t.split("-");
    return { "@type": "OpeningHoursSpecification", dayOfWeek: dias, opens, closes };
  });
};

const negocio = () => ({
  "@type": "LocalBusiness",
  "@id": LOCAL,
  name: NEGOCIO.nombre,
  legalName: NEGOCIO.razonSocial,
  foundingDate: NEGOCIO.fundacion,
  url: `${NEGOCIO.url}/`,
  logo: `${NEGOCIO.url}/img/discar.svg`,
  image: `${NEGOCIO.url}/compartir/inicio.jpg`,
  telephone: NEGOCIO.telefonoEnlace,
  email: NEGOCIO.correo,
  address: {
    "@type": "PostalAddress",
    streetAddress: NEGOCIO.calle,
    addressLocality: NEGOCIO.ciudad,
    addressRegion: NEGOCIO.provincia,
    postalCode: NEGOCIO.codigoPostal,
    addressCountry: "AR",
  },
  geo: { "@type": "GeoCoordinates", latitude: NEGOCIO.lat, longitude: NEGOCIO.lng },
  openingHoursSpecification: horarios(),
  areaServed: ZONA,
  sameAs: [NEGOCIO.instagram, NEGOCIO.facebook],
});

export interface Articulo {
  titulo: string;
  /** Fechas en formato AAAA-MM-DD */
  publicado: string;
  modificado: string;
}

interface Opciones {
  url: string;
  nombre?: string;
  preguntas?: Pregunta[];
  servicio?: Solucion;
  tipo?: "AboutPage";
  cobertura?: { servicio: string; provincias: string[] };
  seccion?: { slug: string; nombre: string };
  articulo?: Articulo;
  imagen: string;
  descripcion: string;
}

/** Datos estructurados (schema.org) de cada página. */
export const esquema = ({
  url,
  nombre,
  preguntas = [],
  servicio,
  tipo,
  cobertura,
  seccion,
  articulo,
  imagen,
  descripcion,
}: Opciones) => {
  const grafo: object[] = [negocio()];
  if (tipo) grafo.push({ "@type": tipo, name: nombre, url, mainEntity: { "@id": LOCAL } });
  if (servicio)
    grafo.push({
      "@type": "Service",
      name: servicio.h1,
      serviceType: servicio.nombre,
      description: servicio.respuesta.texto,
      provider: { "@id": LOCAL },
      areaServed: ZONA,
      url,
    });
  if (cobertura)
    grafo.push({
      "@type": "Service",
      name: cobertura.servicio,
      provider: { "@id": LOCAL },
      areaServed: cobertura.provincias.map((name) => ({ "@type": "State", name: `${name}, Argentina` })),
      url,
    });
  if (articulo)
    grafo.push({
      "@type": "BlogPosting",
      headline: articulo.titulo,
      description: descripcion,
      image: imagen,
      datePublished: articulo.publicado,
      dateModified: articulo.modificado,
      inLanguage: "es-AR",
      author: { "@id": LOCAL },
      publisher: { "@id": LOCAL },
      mainEntityOfPage: url,
    });
  if (preguntas.length)
    grafo.push({
      "@type": "FAQPage",
      mainEntity: preguntas.map((p) => ({
        "@type": "Question",
        name: p.pregunta,
        acceptedAnswer: { "@type": "Answer", text: p.respuesta },
      })),
    });
  if (nombre)
    grafo.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        { name: "Inicio", item: `${NEGOCIO.url}/` },
        ...(seccion ? [{ name: seccion.nombre, item: `${NEGOCIO.url}/${seccion.slug}/` }] : []),
        { name: nombre, item: url },
      ].map((p, i) => ({ "@type": "ListItem", position: i + 1, ...p })),
    });
  return JSON.stringify({ "@context": "https://schema.org", "@graph": grafo }).replaceAll("</", "<\\/");
};
