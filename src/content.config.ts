// Las notas del blog son archivos .md en src/contenido/blog/. Si a una le falta
// un dato o se pasa de largo, la web no compila y el error dice cuál es.
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { FOTOS } from "./datos/fotos";
import { PRODUCTOS } from "./datos/paginas";
import { MOSTRADOR } from "./datos/mostrador";
import { SECTORES } from "./datos/sectores";
import { SOLUCIONES } from "./datos/soluciones";

const slugs = [...SOLUCIONES, ...SECTORES, ...MOSTRADOR, PRODUCTOS].map((p) => p.slug) as [string, ...string[]];
const fotos = Object.keys(FOTOS) as [string, ...string[]];

const blog = defineCollection({
  loader: glob({ base: "./src/contenido/blog", pattern: "**/*.md" }),
  schema: z.strictObject({
    /** Título de la nota, como la pregunta que haría un cliente */
    titulo: z.string(),
    /** Título en Google, hasta 62 caracteres */
    tituloGoogle: z.string().max(62),
    /** Descripción en Google, hasta 158 caracteres */
    descripcion: z.string().max(158),
    bajada: z.string(),
    fecha: z.date(),
    actualizado: z.date().optional(),
    /** Una de las fotos de src/datos/fotos.ts */
    foto: z.enum(fotos),
    /** Páginas donde aparece la nota. La primera es la del servicio que se ofrece al final. */
    paginas: z.array(z.enum(slugs)).min(1),
    /** Mensaje que se carga en WhatsApp */
    mensaje: z.string(),
    /** Dos o tres frases que contestan la pregunta: es lo que citan Google y las IA */
    respuesta: z.string().max(420),
    preguntas: z.array(z.strictObject({ pregunta: z.string(), respuesta: z.string() })).default([]),
    fuentes: z.array(z.strictObject({ nombre: z.string(), url: z.url() })).default([]),
  }),
});

export const collections = { blog };
