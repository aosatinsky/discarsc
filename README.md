# Discar

Web de [Discar](https://discarsc.com.ar): seguridad, porteros, telefonía IP y redes en San Miguel de Tucumán.

Hecha con [Astro](https://astro.build) y lista para Cloudflare Workers. Es un sitio estático: no hay servidor, base de datos ni claves.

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

| Comando          | Qué hace                          |
| ---------------- | --------------------------------- |
| `npm run dev`    | Abre el sitio en la computadora   |
| `npm run check`  | Revisa errores de tipos           |
| `npm run build`  | Genera el sitio en `dist/`        |
| `npm run deploy` | Compila y despliega en Cloudflare |

## Desplegar

### Automático, desde GitHub

En Cloudflare: **Workers & Pages → Create application → GitHub**, elegir `discarsc`, dejar el nombre `discarsc` y completar:

- Build command: `npx cf build`
- Deploy command: `npx cf deploy --prebuilt`

Cada push a `main` actualiza la web.

### A mano

```bash
npx cf auth login
npm run deploy
```

La primera vez queda en una dirección `*.workers.dev`. Esas direcciones llevan `noindex` (ver `public/_headers`) para que Google no indexe la copia de prueba.

## Pasar el dominio

`discarsc.com.ar` todavía apunta a la tienda anterior. Antes de cambiarlo:

1. Validar textos y marcas con el local.
2. Reemplazar las fotos ilustrativas por trabajos propios.
3. Crear `public/_redirects` con las direcciones viejas que tienen visitas, para no perder lo ganado en Google. Una por línea: `/direccion-vieja /camaras-de-seguridad/ 301`.
4. Descomentar `domains` en `cloudflare.config.ts` y desplegar. Si Cloudflare avisa que ya existe un registro DNS para el dominio, hay que quitar primero el que apunta a la tienda. **No tocar los registros de correo (MX y TXT).**
5. Enviar `https://discarsc.com.ar/sitemap.xml` en Google Search Console.

## SEO y buscadores con IA

- Datos estructurados (negocio, servicio, preguntas, migas) en `src/util/esquema.ts`.
- `sitemap.xml` y `llms.txt` se generan a partir del contenido.
- Cada página abre con una pregunta y una respuesta directa, que es lo que suelen citar los asistentes.
- Largo recomendado: título hasta 62 caracteres, descripción hasta 158.
