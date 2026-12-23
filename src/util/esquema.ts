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
  logo: `${NEGOCIO.url}/img/discar-logo.svg`,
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
  sameAs: NEGOCIO.redes,
});

interface Opciones {
  url: string;
  nombre?: string;
  preguntas?: Pregunta[];
  servicio?: Solucion;
  tipo?: "AboutPage";
  cobertura?: { servicio: string; provincias: string[] };
}

/** Datos estructurados (schema.org) de cada página. */
export const esquema = ({ url, nombre, preguntas = [], servicio, tipo, cobertura }: Opciones) => {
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
        { "@type": "ListItem", position: 1, name: "Inicio", item: `${NEGOCIO.url}/` },
        { "@type": "ListItem", position: 2, name: nombre, item: url },
      ],
    });
  return JSON.stringify({ "@context": "https://schema.org", "@graph": grafo }).replaceAll("</", "<\\/");
};
