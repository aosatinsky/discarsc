export interface Texto {
  titulo: string;
  texto: string;
  /** En las opciones: la página del sitio que lo cuenta mejor */
  pagina?: string;
}
export interface Pregunta {
  pregunta: string;
  respuesta: string;
}
export interface Respuesta {
  pregunta: string;
  texto: string;
}
/** "foto" busca en src/assets/fotos/; "equipo" busca en src/assets/equipos/ */
export type Imagen = { foto: string } | { equipo: string };
export interface Ejemplo {
  titulo: string;
  icono: string;
  incluye: string[];
}

interface Base {
  slug: string;
  nombre: string;
  icono: string;
  /** Frase corta para las tarjetas */
  corta: string;
  /** Título hasta 62 caracteres, descripción hasta 158 */
  seo: { titulo: string; descripcion: string };
  h1: string;
  bajada: string;
  imagen: Imagen;
  /** Respuesta directa: es lo que citan Google y los asistentes de IA */
  respuesta: Respuesta;
  opciones: { titulo: string; lista: Texto[] };
  preguntas: Pregunta[];
}
export interface Solucion extends Base {
  ejemplos: Ejemplo[];
  /** Para cambiar los textos de la sección de ejemplos. "mensaje" es el inicio del WhatsApp. */
  textosEjemplos?: { titulo: string; bajada: string; boton: string; mensaje: string; cierre?: string };
  /** Lo que conviene saber antes de comprar. Va después de los ejemplos. */
  antes?: { titulo: string; lista: Texto[] };
  marcas: string[];
  relacionadas: string[];
}
export interface Sector extends Base {
  instalamos: string[];
  preseleccion: string[];
}
export interface Rubro {
  equipo: string;
  nombre: string;
  texto: string;
  /** La página del servicio, si tiene */
  pagina?: string;
}
