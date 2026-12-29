import { EXCEPCIONES, HORARIOS, NEGOCIO } from "../datos/negocio";
import type { Pregunta, Solucion } from "../datos/tipos";

const DIAS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const LOCAL = `${NEGOCIO.url}/#local`;
const SITIO = `${NEGOCIO.url}/#sitio`;
const HOY = new Date().toISOString().slice(0, 10);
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

/** Feriados y días con otro horario. Sin turnos, schema.org pide abrir y cerrar a la misma hora. */
const excepciones = () =>
  Object.entries(EXCEPCIONES)
    .filter(([dia]) => dia >= HOY)
    .flatMap(([dia, turnos]) =>
      (turnos.length ? turnos : [["00:00", "00:00"]]).map(([opens, closes]) => ({
        "@type": "OpeningHoursSpecification",
        validFrom: dia,
        validThrough: dia,
        opens,
        closes,
      })),
    );

const negocio = () => ({
  "@type": "ElectronicsStore",
  "@id": LOCAL,
  name: NEGOCIO.nombre,
  alternateName: NEGOCIO.otrosNombres,
  description: NEGOCIO.descripcion,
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
  hasMap: NEGOCIO.mapa,
  openingHoursSpecification: horarios(),
  specialOpeningHoursSpecification: excepciones(),
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    name: "WhatsApp",
    telephone: `+${NEGOCIO.whatsappEnlace}`,
    url: `https://wa.me/${NEGOCIO.whatsappEnlace}`,
    availableLanguage: "es",
  },
  areaServed: ZONA,
  sameAs: [NEGOCIO.instagram, NEGOCIO.facebook],
});

/** El nombre del sitio, como tiene que salir en Google. */
const sitio = () => ({
  "@type": "WebSite",
  "@id": SITIO,
  name: NEGOCIO.nombre,
  alternateName: NEGOCIO.otrosNombres,
  url: `${NEGOCIO.url}/`,
  inLanguage: "es-AR",
  publisher: { "@id": LOCAL },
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
  const grafo: object[] = [negocio(), sitio()];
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
