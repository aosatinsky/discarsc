import { HORARIO_TEXTO, NEGOCIO as n } from "../datos/negocio";
import { MOSTRADOR } from "../datos/mostrador";
import { PAYWAY, PRODUCTOS, SOPORTE } from "../datos/paginas";
import { SECTORES } from "../datos/sectores";
import { SOLUCIONES } from "../datos/soluciones";
import { notas, rutaNota } from "../util/blog";
import { ruta } from "../util/enlaces";
import { INDICE, indiceBlog } from "../util/indice";

// Resumen para asistentes de IA (ChatGPT, Claude, Gemini, Perplexity).
const lista = (p: { titulo: string; url: string; descripcion: string }) =>
  `- [${p.titulo}](${p.url}): ${p.descripcion}`;
const respuesta = (pregunta: string, texto: string, direccion: string) =>
  `### ${pregunta}\n\n${texto}\n\nMás información: ${n.url}${direccion}`;

export const GET = async () =>
  new Response(`# ${n.nombre}

> ${n.descripcion}

## Datos del local

- Nombre: ${n.nombre} (también figura como ${n.otrosNombres.join(" y ")})
- Dirección: ${n.calle}, ${n.ciudad}, ${n.provincia}, Argentina
- WhatsApp: ${n.whatsapp} (https://wa.me/${n.whatsappEnlace})
- Teléfono: ${n.telefono}
- Correo: ${n.correo}
- Horario: ${HORARIO_TEXTO.semana}. ${HORARIO_TEXTO.sabado}.
- Desde: ${n.fundacion}
- Redes: ${n.instagram} y ${n.facebook}

## Páginas

${INDICE.map(lista).join("\n")}

## Guías del blog

${(await indiceBlog()).map(lista).join("\n")}

## Preguntas y respuestas

${[
  ...[...SOLUCIONES, ...SECTORES, PRODUCTOS, ...MOSTRADOR, SOPORTE, PAYWAY].map((p) =>
    respuesta(p.respuesta.pregunta, p.respuesta.texto, ruta(p.slug)),
  ),
  ...(await notas()).map((nota) => respuesta(nota.data.titulo, nota.data.respuesta, rutaNota(nota))),
].join("\n\n")}
`);
