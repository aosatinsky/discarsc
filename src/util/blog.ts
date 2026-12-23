import { getCollection, type CollectionEntry } from "astro:content";

export type Nota = CollectionEntry<"blog">;

/** Todas las notas, de la más nueva a la más vieja. */
export const notas = async () =>
  (await getCollection("blog")).sort(
    (a, b) => +b.data.fecha - +a.data.fecha || a.data.titulo.localeCompare(b.data.titulo, "es"),
  );

/** Hasta tres notas para seguir leyendo: primero las que comparten más páginas. */
export const seguirLeyendo = async (nota: Nota) => {
  const comunes = (n: Nota) => n.data.paginas.filter((p) => nota.data.paginas.includes(p)).length;
  return (await notas())
    .filter((n) => n.id !== nota.id)
    .sort((a, b) => comunes(b) - comunes(a))
    .slice(0, 3);
};

/** Hasta tres notas para una página. Sin página, una de cada servicio. */
export const notasPara = async (pagina?: string) =>
  (await notas())
    .filter((n, i, lista) =>
      pagina ? n.data.paginas.includes(pagina) : lista.findIndex((o) => o.data.paginas[0] === n.data.paginas[0]) === i,
    )
    .slice(0, 3);

export const rutaNota = (nota: Nota) => `/blog/${nota.id}/`;
export const revisada = (nota: Nota) => nota.data.actualizado ?? nota.data.fecha;
export const diaISO = (d: Date) => d.toISOString().slice(0, 10);
export const fechaLarga = (d: Date) =>
  d.toLocaleDateString("es-AR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
export const minutos = (nota: Nota) => Math.max(1, Math.round((nota.body ?? "").split(/\s+/).length / 200));
