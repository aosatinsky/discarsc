import { ACTUALIZADO } from "../datos/negocio";
import { INDICE } from "../util/indice";

export const GET = () =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${INDICE.map(
      (p) => `  <url><loc>${p.url}</loc><lastmod>${ACTUALIZADO}</lastmod></url>`,
    ).join("\n")}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
