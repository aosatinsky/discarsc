import { HORARIO_TEXTO, NEGOCIO as n } from "../datos/negocio";
import { INDICE, indiceBlog } from "../util/indice";

// Resumen para asistentes de IA (ChatGPT, Claude, Gemini, Perplexity).
const lista = (p: { titulo: string; url: string; descripcion: string }) =>
  `- [${p.titulo}](${p.url}): ${p.descripcion}`;

export const GET = async () =>
  new Response(`# ${n.nombre}

> ${n.descripcion}

${n.calle}, ${n.ciudad}. Tel. ${n.telefono}. WhatsApp ${n.whatsapp}. ${HORARIO_TEXTO.semana}. ${HORARIO_TEXTO.sabado}.

## Páginas

${INDICE.map(lista).join("\n")}

## Guías del blog

${(await indiceBlog()).map(lista).join("\n")}
`);
