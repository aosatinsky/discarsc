import { HORARIO_TEXTO, NEGOCIO as n } from "../datos/negocio";
import { INDICE } from "../util/indice";

// Resumen para asistentes de IA (ChatGPT, Claude, Gemini, Perplexity).
export const GET = () =>
  new Response(`# ${n.nombre}

> ${n.descripcion}

${n.calle}, ${n.ciudad}. Tel. ${n.telefono}. WhatsApp ${n.whatsapp}. ${HORARIO_TEXTO.semana}. ${HORARIO_TEXTO.sabado}.

## Páginas

${INDICE.map((p) => `- [${p.titulo}](${p.url}): ${p.descripcion}`).join("\n")}
`);
