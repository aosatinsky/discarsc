# Guía para quienes trabajan en la web de Discar

Es para personas y para cualquier agente (Codex, Claude Code, Cursor, Gemini u otro). Si algo de acá no coincide con el código, vale el código: corregí esta guía en el mismo cambio.

El [README](README.md) explica cómo publicar, el dominio y el blog. Acá está lo que hay que respetar al cambiar algo.

## Qué es

Discar es un local de San Miguel de Tucumán, abierto en 1996. Vende, instala y repara a domicilio cámaras, alarmas, porteros, accesos, centrales telefónicas y redes. También vende electrónica de todo tipo en el mostrador y representa a Payway.

La web busca dos cosas: que lo encuentren en Google y en los asistentes de IA, y que escriban por WhatsApp. No es una tienda online: **no se muestran precios, stock ni modelos**.

- Astro estático con TypeScript, en Cloudflare Workers. Sin servidor, base de datos ni claves. Lo único aparte es la medición.
- CSS propio, sin Tailwind ni librerías. JavaScript solo para menú, parallax, horario en vivo y armador de consultas.
- No sumes dependencias sin necesidad real. Explicala en el pull request.
- Todo en español: textos, archivos, variables, clases, comentarios y commits.

## Comandos

Hace falta Node 22.23.4 o más nuevo.

```bash
npm install
npm run dev        # sitio local
npm run formato    # Prettier
npm run check      # tipos
npm run build      # genera dist/
npm run revisar    # enlaces, SEO, imágenes y redirecciones (después de build)
```

## Antes de dar algo por terminado

1. `npm run formato && npm run check && npm run build && npm run revisar`, todo sin errores.
2. Miralo en el navegador a **390, 820 y 1280 px** de ancho. Nada se corta ni se mueve de costado.
3. Si cambió un título o una foto, o hay una página nueva, regenerá su imagen para compartir (`herramientas/compartir.mjs`).
4. Decí qué probaste y qué no. No digas que algo funciona si no lo viste.

## Cómo se trabaja

- `main` es producción. Trabajá en una rama y abrí un pull request.
- Un tema por pull request, con una captura si cambia algo visual.
- Commits cortos, en español, contando qué cambia para quien visita la web.
- El repo es **público**: nada de claves, datos de clientes ni conversaciones internas.

## Dónde está cada cosa

| Qué                                        | Dónde                                       |
| ------------------------------------------ | ------------------------------------------- |
| Teléfonos, dirección, horarios y feriados  | `src/datos/negocio.ts`                      |
| Encabezado, escenas y textos de la portada | `src/datos/inicio.ts`                       |
| Servicios (cámaras, alarmas, porteros…)    | `src/datos/soluciones.ts`                   |
| Productos con página propia                | `src/datos/mostrador.ts`                    |
| Páginas por cliente (edificios, casas…)    | `src/datos/sectores.ts`                     |
| Productos, Soporte, Payway, Contacto       | `src/datos/paginas.ts`                      |
| Rubros y lista larga de productos          | `src/datos/rubros.ts`                       |
| Notas del blog, una por archivo            | `src/contenido/blog/*.md`                   |
| Fotos y su texto alternativo               | `src/assets/fotos/`, `src/datos/fotos.ts`   |
| Productos recortados                       | `src/assets/equipos/`                       |
| Logo e íconos                              | `public/img/`                               |
| Colores, tipografías y medidas             | `src/estilos/tokens.css`                    |
| Datos estructurados, sitemap y `llms.txt`  | `src/util/esquema.ts`, `src/util/indice.ts` |
| Redirecciones de la tienda anterior        | `public/_redirects`                         |

El contenido va en `src/datos/`, no suelto en los `.astro`. Un teléfono o un horario se escribe una sola vez, en `negocio.ts`; si aparece dentro de una respuesta y cambia, buscalo en todo el repo.

**Sumar un servicio:** agregá la entrada en `soluciones.ts` y su ícono en `public/img/`. La página, el menú, el pie, la portada, el sitemap y `llms.txt` salen solos. Son nueve: la grilla de tres columnas queda pareja.

**Sumar una nota:** copiá una de `src/contenido/blog/`. Si falta un dato, la compilación avisa.

## Design system

La marca sale del emblema de Discar: una **D**, recta a la izquierda y redonda a la derecha. Esa forma se repite en botones, fotos, viñetas y tarjetas. Es lo que hace que todo parezca de la misma familia.

### Color

Usá siempre las variables de `tokens.css`, nunca el valor suelto.

| Variable        | Valor     | Uso                                                                   |
| --------------- | --------- | --------------------------------------------------------------------- |
| `--rojo`        | `#e4312a` | La marca: fondos grandes, el arco, viñetas y detalles                 |
| `--rojo-accion` | `#c9251f` | Botones con texto blanco                                              |
| `--rojo-texto`  | `#b81f19` | Texto y enlaces rojos sobre blanco o niebla                           |
| `--carbon`      | `#1a1718` | Texto, secciones oscuras, pie                                         |
| `--led`         | `#e2f23c` | Acento: íconos de ejemplos, pasos, popurrí. Encima, solo texto carbón |
| `--niebla`      | `#f1f1ef` | Secciones alternadas y fondo de productos                             |
| `--texto-suave` | `#625e5f` | Texto secundario                                                      |
| `--linea`       | `#d8d6d3` | Bordes y separadores                                                  |

- Blanco sobre `--rojo` da 4,4:1: solo para títulos y texto grande o en negrita. Para texto chico, `--rojo-accion`.
- Alterná los fondos: dos secciones seguidas no llevan el mismo color fuerte.
- `--led` en una sola sección grande por página.

### Tipografía

- **Archivo Expanded** (`--font-titulo`), 700 y 800: títulos, tarjetas y cifras.
- **Archivo** (`--font-texto`), 400 a 700: todo lo demás. Cuerpo de 17 px; nada por debajo de 14.
- Los tamaños de `h1`, `h2` y `.baj` ya son fluidos en `sitio.css`. No inventes otros.

### Formas y espacio

- La D: `border-radius: 0 var(--radio-d) var(--radio-d) 0`. Las tarjetas llevan solo la esquina inferior derecha redonda (`--radio-esquina`).
- No uses tarjetas redondeadas en las cuatro esquinas, degradados ni sombras decorativas.
- Cada sección es `<section class="s">` con `<div class="w">` adentro. Eso da los márgenes: sin `.s`, el texto queda pegado al borde en el celular.
- Fondos: `.nieb` (niebla), `.rojo`, `.carb` (carbón).
- **Ninguna grilla deja huecos.** `.g3` y `.g4` se usan con cantidades que llenan las filas; `.notas` se acomoda sola.

### Componentes

Reutilizá antes de crear.

| Componente                     | Para qué                                                              |
| ------------------------------ | --------------------------------------------------------------------- |
| `Ventana`                      | Foto recortada en D, o un producto que se sale del marco, con el arco |
| `BotonWhatsApp`                | Siempre con un mensaje que diga de qué se trata                       |
| `RespuestaDirecta`             | Pregunta y respuesta corta, arriba en cada página                     |
| `Opciones`                     | Lista de dos a seis opciones con viñeta en D                          |
| `Ejemplos`                     | Tres casos por servicio                                               |
| `Preguntas`                    | Preguntas frecuentes                                                  |
| `TarjetaPagina`, `TarjetaNota` | Enlaces a páginas y a notas                                           |
| `Guias`                        | Notas relacionadas con la página                                      |
| `Popurri`                      | La franja de "vendemos de todo"                                       |
| `Equipo`                       | Un producto recortado, en el tamaño justo para cada pantalla          |
| `Portada`                      | El encabezado de la portada, con los seis rubros                      |

Botones: `.d-boton`, con `--carbon`, `--linea` o `--blanco`. Un botón principal por bloque y, como mucho, uno secundario.

### Íconos, fotos y movimiento

- Íconos: SVG de `48×48`, trazo carbón de 3, esquinas rectas y un solo detalle rojo. Sin emojis.
- Fotos: luz natural, estilo documental, manos y equipos, sin marcas ni texto legible. Las actuales son ilustrativas (IA): **no las presentes como trabajos de Discar**. Van en WebP de 1300×975.
- Productos: recorte con fondo transparente, hasta 700 px, con algo rojo. Se muestran con `Equipo`, que genera los tamaños chicos: no los pongas con `<img>`.
- El movimiento ya está en `movimiento.ts`. Respetá `prefers-reduced-motion`: sin animaciones, todo se tiene que ver y usar igual.
- Cortes: 1120 px (menú), 1060 (grillas), 860 (principal) y 600 (celular).

### Accesibilidad

Un solo `h1` por página, títulos en orden, `alt` en cada imagen (vacío si es decorativa), foco visible, botones de 44 px o más y contraste de 4,5:1 en texto.

## Cómo escribe Discar

Como alguien del mostrador que sabe y no te apura.

- **Discar no es solo seguridad.** Seguridad, comunicación, redes, productos, cobros y soporte pesan lo mismo, sobre todo en la portada.
- De vos: "contanos", "vení", "te decimos". Español de Argentina.
- Frases cortas, sin tecnicismos o con el tecnicismo explicado.
- Primero lo que le sirve al cliente, después el equipo.
- Los títulos dicen algo concreto. Nada de "soluciones integrales", "líderes" ni "de vanguardia".
- Sin rayas largas, sin mayúsculas para gritar y sin signos de exclamación de más.

### Lo que no se puede inventar

Precios, plazos, garantías, descuentos, cantidad de clientes, reseñas, certificaciones ni trabajos hechos. Si no está en el repo ni lo confirmó el local, no va. En la duda, escribí "consultanos".

Hoy no se menciona monitoreo de alarmas, porque falta confirmarlo. Para saber qué vende el local, mirá su Instagram (@discar.tuc): lo que publica ahí se puede nombrar, sin precio ni modelo.

Los datos legales o técnicos del blog llevan su fuente en `fuentes`, oficial si existe.

### Payway

Son estrictos con su marca y el material tiene autorización.

- Discar es **representante** de Payway en Tucumán, Salta, Jujuy, Catamarca y La Rioja. El resto de los servicios es en Tucumán; en otras provincias, solo proyectos grandes.
- Logo sin cambiar color ni proporción, sobre blanco y con aire. Nunca sobre rojo, ni recortado en D, ni girado.
- Decí "terminal", no "posnet": es otra marca.
- No escribas "te vendemos" para Payway. El mensaje es: cobrá con tarjeta, más rápido que por el banco y con soporte en el local.

## SEO y asistentes de IA

- Cada página responde una búsqueda real. No hagas dos para la misma.
- Título hasta 62 caracteres y descripción hasta 158, únicos. Nombrá Tucumán donde corresponda.
- `respuesta` contesta en dos o tres frases y se entiende sola: es lo que citan Google y las IA. También sale en `llms.txt`.
- Si un rubro de Productos tiene página, poné su `pagina` en `rubros.ts` para que la tarjeta la enlace.
- Al editar textos, actualizá `ACTUALIZADO` en `negocio.ts`. En una nota, usá `actualizado`.
- **Si cambia una dirección, agregá su redirección** en `public/_redirects`.
- En Cloudflare, una redirección le gana a una página que existe. Una regla como `/blog/*` ya dejó inaccesible el blog entero sin dar ningún error. `npm run revisar` lo detecta.

## Medición

- `src/scripts/medir.ts` cuenta visitas y toques en WhatsApp, teléfono, correo, mapa y redes. No usa cookies ni guarda datos de las personas: **que siga así**, porque el pie lo promete.
- Lo recibe un Worker aparte (`medicion/`), que solo suma totales por día en una base D1. El panel está en `/panel` y pide clave.
- Si sumás un lugar nuevo con botón de contacto, agregalo en `lugar()` para distinguirlo en el panel.
- `medicion/` no se publica con la web: `cd medicion && npx cf deploy`.

## No tocar sin avisar

- `public/_redirects`: conserva lo ganado en Google por la tienda anterior. Se suma, no se borra.
- El logo. El actual es provisorio y lo define el local. Si cambia, usá nombres de archivo nuevos.
- Los registros de correo del dominio (MX, TXT, DKIM y DMARC).
- `cloudflare.config.ts` y `.github/workflows/`: afectan la publicación.
