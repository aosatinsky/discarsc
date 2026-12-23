import { INDICE, indiceBlog } from "../util/indice";

export const GET = async () =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[
      ...INDICE,
      ...(await indiceBlog()),
    ]
      .map((p) => `  <url><loc>${p.url}</loc><lastmod>${p.fecha}</lastmod></url>`)
      .join("\n")}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
