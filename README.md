# Discar

Web de [Discar](https://discarsc.com.ar): seguridad, porteros, telefonía IP y redes en San Miguel de Tucumán.

Hecha con [Astro](https://astro.build) y lista para Cloudflare Workers. Es un sitio estático: no hay servidor, base de datos ni claves.

**¿Vas a cambiar algo?** Leé primero [AGENTS.md](AGENTS.md): lineamientos, design system y qué revisar. Vale para personas y para agentes de IA.

## Empezar

Hace falta Node 22.23.4 o más nuevo.

```bash
npm install
npm run dev
```

## Qué se edita y dónde

| Quiero cambiar                             | Archivo                                                      |
| ------------------------------------------ | ------------------------------------------------------------ |
| Teléfono, WhatsApp, dirección, horarios    | `src/datos/negocio.ts`                                       |
| Una especialidad (cámaras, porteros…)      | `src/datos/soluciones.ts`                                    |
| Una página por cliente (edificios, casas…) | `src/datos/sectores.ts`                                      |
| Los rubros de Productos                    | `src/datos/rubros.ts`                                        |
| Productos, Soporte, Payway y Contacto      | `src/datos/paginas.ts` y su archivo en `src/pages/`          |
| Portada: edificio, recorrido, preguntas    | `src/datos/inicio.ts` y `src/pages/index.astro`              |
| Quiénes somos: historia, marcas, atención  | `src/datos/nosotros.ts`                                      |
| Fotos                                      | `src/assets/fotos/` y su descripción en `src/datos/fotos.ts` |
| Colores y tipografías                      | `src/estilos/tokens.css`                                     |

Para agregar una especialidad o un sector alcanza con sumar una entrada en su archivo: la página, el sitemap y `llms.txt` se generan solos. La portada y el pie también la toman (el menú, solo las especialidades).

Al cambiar textos, actualizá la fecha `ACTUALIZADO` en `src/datos/negocio.ts`.

## Comandos

| Comando           | Qué hace                                                                                   |
| ----------------- | ------------------------------------------------------------------------------------------ |
| `npm run dev`     | Abre el sitio en la computadora                                                            |
| `npm run check`   | Revisa errores de tipos                                                                    |
| `npm run build`   | Genera el sitio en `dist/`                                                                 |
| `npm run revisar` | Busca enlaces rotos, errores de SEO y redirecciones que tapan páginas (después de `build`) |
| `npm run formato` | Ordena el código con Prettier                                                              |
| `npm run deploy`  | Compila y despliega en Cloudflare                                                          |

### Blog

Cada nota es un archivo `.md` en `src/contenido/blog/`; el nombre del archivo es su dirección. Para sumar una, copiá otra y cambiá los datos de arriba. Si falta alguno o un título se pasa de largo, la compilación falla y dice cuál (`src/content.config.ts`).

- `paginas` son las páginas del sitio donde aparece la nota; la primera es el servicio que se ofrece al final.
- `respuesta` es lo que suelen citar Google y las IA: que conteste la pregunta en dos o tres frases.
- Si cambiás algo de fondo, agregá `actualizado: AAAA-MM-DD`.
- Los datos legales y técnicos llevan su fuente en `fuentes`.
- Después generá su imagen: `SOLO=blog node herramientas/compartir.mjs`.

### Imágenes para compartir

Lo que se ve al mandar un enlace por WhatsApp está en `public/compartir/`, una imagen por página. Si cambia un título o una foto, o se suma una página, se regeneran con `herramientas/compartir.mjs` (las instrucciones están adentro del archivo).

### Logo

Es provisorio, hasta que el local elija el definitivo. Son tres archivos en `public/img/` (`logo-discar.svg`, `logo-discar-negativo.svg` e `icono-discar.svg`) y uno en `herramientas/` para las imágenes de compartir. Al cambiarlo, usá nombres de archivo nuevos: el navegador guarda los viejos por un día.

### Payway

El logo y las fotos de `public/img/payway/` son material oficial de Payway (el logo es el de julio de 2026). Sus condiciones piden **autorización previa por escrito** y usar solo material aprobado: no cambiar color ni proporción, no ponerlo sobre rojo ni recortarlo en D. No decirles "posnet" a sus terminales, porque Posnet es otra marca.

## Desplegar

### Automático, desde GitHub

Cada push a `main` compila, revisa y despliega la web (`.github/workflows/desplegar.yml`). Los pull requests solo se compilan y se revisan: no despliegan ni ven claves.

La clave es el secreto `CLOUDFLARE_API_TOKEN` del entorno `produccion` de GitHub, que solo acepta la rama `main`. Tiene que ser un token de cuenta limitado al Worker `discarsc` (Editor) y a la zona `discarsc.com.ar` (Workers Routes, Write). No usar uno con acceso a otros Workers: quien puede cambiar `main` puede usarlo.

Para volver a desplegar sin cambios: **Actions → Desplegar → Run workflow**.

### A mano

```bash
npx cf auth login
npm run deploy
```

La primera vez queda en una dirección `*.workers.dev`. Esas direcciones llevan `noindex` (ver `public/_headers`) para que Google no indexe la copia de prueba.

## Dominio

`discarsc.com.ar` sirve esta web desde el 23/12/2026 (campo `domains` de `cloudflare.config.ts`). `www` redirige al dominio sin www con una regla de la zona.

- `public/_redirects` lleva cada dirección de la tienda anterior a su página nueva. No borrarlo: conserva lo ganado en Google.
- **No tocar los registros de correo (MX, TXT, DKIM y DMARC).** El correo está en Zoho.
- Para volver a la tienda anterior: quitar el dominio del Worker y crear dos registros A de `discarsc.com.ar`, solo DNS, a `185.133.35.13` y `185.133.35.14`.
- Falta: enviar `https://discarsc.com.ar/sitemap.xml` en Google Search Console y reemplazar las fotos ilustrativas por trabajos propios.

## SEO y buscadores con IA

- Datos estructurados (negocio, servicio, preguntas, migas) en `src/util/esquema.ts`.
- `sitemap.xml` y `llms.txt` se generan a partir del contenido.
- Cada página abre con una pregunta y una respuesta directa, que es lo que suelen citar los asistentes.
- Largo recomendado: título hasta 62 caracteres, descripción hasta 158.
