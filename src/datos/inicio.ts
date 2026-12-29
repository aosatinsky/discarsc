// Textos de la portada.
export const SEO_INICIO = {
  titulo: "Discar: seguridad, porteros y telefonía IP en Tucumán",
  descripcion:
    "Cámaras, porteros, teléfonos, radios, redes y electrónica en Tucumán. Vendemos, instalamos y reparamos desde 1996. Córdoba 429.",
};

// El encabezado. El primero es el mensaje general; los otros seis tienen su botón en la franja.
// Que sean seis: en el celular van de a dos. "titulo" es [parte blanca, parte amarilla].
interface Portada {
  nombre: string;
  titulo: [string, string];
  texto: string;
  /** De src/assets/fotos/. Sin foto se ven los productos amontonados. */
  foto?: string;
  /** Punto de la foto que no se puede cortar */
  foco?: string;
  lista?: [string, string][];
  enlace: { texto: string; ruta: string };
  mensaje: string;
}
export const PORTADA: Portada[] = [
  {
    nombre: "Todo",
    titulo: ["Si tiene cable, pila o señal,", "es lo nuestro"],
    texto:
      "Vendemos, instalamos y reparamos cámaras, teléfonos, radios, redes y luces en Tucumán. Y ayudamos a tu negocio a cobrar con tarjeta.",
    enlace: { texto: "Ver todo lo que hacemos", ruta: "#que-hacemos" },
    mensaje: "Hola Discar, quiero hacer una consulta. ",
  },
  {
    nombre: "Seguridad",
    titulo: ["Cuidá lo tuyo,", "estés donde\u00a0estés"],
    texto: "Cámaras, alarmas, porteros y cerraduras inteligentes. Vamos, los instalamos y te enseñamos a usarlos.",
    foto: "cerradura",
    lista: [
      ["Cámaras", "/camaras-de-seguridad/"],
      ["Alarmas", "/alarmas/"],
      ["Porteros", "/porteros-electricos/"],
      ["Cerraduras", "/cerraduras-inteligentes/"],
    ],
    enlace: { texto: "Ver los servicios", ruta: "#especialidades" },
    mensaje: "Hola Discar, quiero consultar por seguridad para ",
  },
  {
    nombre: "Comunicación",
    titulo: ["Que tu equipo", "se escuche"],
    texto: "Centrales telefónicas, internos y radios para oficinas, plantas, eventos y campo.",
    foto: "industria",
    lista: [
      ["Centrales telefónicas", "/centrales-telefonicas/"],
      ["Radios y handies", "/radios-y-handies/"],
      ["Teléfonos", "/telefonos/"],
    ],
    enlace: { texto: "Ver centrales e IP", ruta: "/centrales-telefonicas/" },
    mensaje: "Hola Discar, quiero consultar por teléfonos o radios para ",
  },
  {
    nombre: "Redes y wifi",
    titulo: ["Wifi que llega", "hasta el fondo"],
    texto: "Ordenamos la red de tu casa, tu oficina o tu edificio para que todo lo demás funcione.",
    foto: "router",
    foco: "8% 50%",
    lista: [
      ["Redes y wifi", "/redes-y-wifi/"],
      ["Cómo ampliar la señal", "/blog/ampliar-senal-wifi/"],
    ],
    enlace: { texto: "Ver redes y wifi", ruta: "/redes-y-wifi/" },
    mensaje: "Hola Discar, quiero mejorar el wifi o la red de ",
  },
  {
    nombre: "Productos",
    titulo: ["Del ventilador a la pila,", "hay de todo"],
    texto: "Teléfonos, luces led, ventiladores, cargadores, herramientas y mucho más en el mostrador.",
    enlace: { texto: "Ver productos", ruta: "/productos/" },
    mensaje: "Hola Discar, estoy buscando: ",
  },
  {
    nombre: "Cobros",
    titulo: ["Cobrá con tarjeta", "en tu negocio"],
    texto: "Con Payway, más rápido que por el banco. Si algo falla, venís al local y lo vemos en el momento.",
    foto: "comercio",
    enlace: { texto: "Quiero cobrar con tarjeta", ruta: "/payway/" },
    mensaje: "Hola Discar, quiero cobrar con tarjeta en mi negocio. ",
  },
  {
    nombre: "Soporte",
    titulo: ["¿Se rompió?", "Lo vemos"],
    texto: "Revisamos teléfonos, handies, porteros, cámaras y redes. En el local o a domicilio.",
    foto: "reparacion",
    lista: [
      ["En el local", "/soporte-tecnico/"],
      ["A domicilio", "/servicio-tecnico-a-domicilio/"],
    ],
    enlace: { texto: "Ver soporte técnico", ruta: "/soporte-tecnico/" },
    mensaje: "Hola Discar, tengo un equipo que no anda. Es un ",
  },
];

/** Los productos que salen de la D, de atrás para adelante. x, y y alto son porcentajes; px y mx, cuánto se mueven. */
export const PILA = [
  { equipo: "ventilador", x: 34, y: -7, alto: 74, giro: 0, px: 0.02, mx: 6 },
  { equipo: "compu", x: 3, y: 13, alto: 34, giro: 0, px: -0.04, mx: -10 },
  { equipo: "camara", x: 60, y: 7, alto: 33, giro: 0, px: -0.07, mx: -16 },
  { equipo: "radio", x: 63, y: 30, alto: 52, giro: 8, px: 0.03, mx: 9 },
  { equipo: "inalambrico", x: 17, y: 33, alto: 56, giro: -9, px: 0.02, mx: 8 },
  { equipo: "router", x: 40, y: 62, alto: 30, giro: 0, px: 0.01, mx: 5 },
  { equipo: "luz", x: -3, y: 58, alto: 38, giro: 0, px: -0.05, mx: -14 },
  { equipo: "cables", x: 33, y: 55, alto: 40, giro: 0, px: -0.02, mx: -8 },
];

// Botones sobre el edificio dibujado de la página de edificios. x e y son porcentajes del dibujo.
export const EDIFICIO = [
  {
    icono: "camara",
    slug: "camaras-de-seguridad",
    titulo: "Cámaras",
    texto: "Miran la vereda, la cochera y los palieres. Las ves desde el celular.",
    x: 87,
    y: 13.5,
  },
  {
    icono: "redes",
    slug: "redes-y-wifi",
    titulo: "Wifi y red",
    texto: "La base de todo. Señal en cada piso y cableado ordenado.",
    x: 25.2,
    y: 22,
  },
  {
    icono: "central",
    slug: "centrales-telefonicas",
    titulo: "Central IP",
    texto: "Internos, menú de voz y oficina remota.",
    x: 57.8,
    y: 38,
  },
  {
    icono: "videoportero",
    slug: "videoporteros",
    titulo: "Videoportero",
    texto: "Cada departamento ve quién toca antes de abrir.",
    x: 25.2,
    y: 53.9,
  },
  {
    icono: "facial",
    slug: "control-de-acceso",
    titulo: "Acceso facial",
    texto: "Los vecinos y el personal entran con el rostro, sin llave.",
    x: 57.8,
    y: 69.8,
  },
  {
    icono: "portero",
    slug: "porteros-electricos",
    titulo: "Portero IP",
    texto: "La visita llama al departamento o al celular.",
    x: 26,
    y: 89,
  },
];

// Escenas que se suceden al bajar. "tono" es el color de fondo.
export const RECORRIDO = [
  {
    equipo: "camara",
    tono: "niebla",
    titulo: "La cámara cuida",
    texto: "Con alarmas, porteros y cerraduras, mirás y abrís desde el celular, estés donde estés.",
    slug: "camaras-de-seguridad",
    enlace: "Ver cámaras y CCTV",
  },
  {
    equipo: "radio",
    tono: "led",
    titulo: "El handy avisa",
    texto: "En la obra, el campo, un evento o la guardia. Te lo programamos para que salga hablando.",
    slug: "radios-y-handies",
    enlace: "Ver radios y handies",
  },
  {
    equipo: "telefono",
    tono: "rojo",
    titulo: "La central atiende",
    texto: "Menú de voz, internos y oficina remota. Ninguna llamada se pierde.",
    slug: "centrales-telefonicas",
    enlace: "Ver centrales telefónicas e IP",
  },
  {
    equipo: "wifi",
    tono: "carbon",
    titulo: "La red los une",
    texto: "Wifi en cada rincón y cableado prolijo para que todo lo demás funcione.",
    slug: "redes-y-wifi",
    enlace: "Ver redes y wifi",
  },
  {
    equipo: "ventilador",
    tono: "led",
    titulo: "El mostrador resuelve",
    texto: "Ventiladores, luces, cables, cargadores y pilas. Venís, lo ves y te lo llevás.",
    slug: "productos",
    enlace: "Ver productos",
  },
  {
    equipo: "retro",
    tono: "rojo",
    titulo: "El taller arregla",
    texto: "Teléfonos, handies, porteros y cámaras. Lo traés o vamos, y te decimos si conviene repararlo.",
    slug: "soporte-tecnico",
    enlace: "Ver soporte técnico",
  },
  {
    equipo: "payway",
    tono: "niebla",
    titulo: "Y el negocio cobra",
    texto: "Con tarjeta, QR y sin contacto, gracias a Payway. Más rápido que por el banco.",
    slug: "payway",
    enlace: "Quiero cobrar con tarjeta",
  },
] as const;

export const PASOS = [
  {
    titulo: "Nos contás qué necesitás",
    texto: "Por WhatsApp o en el local. Una foto, un plano simple o la dirección ayudan.",
  },
  {
    titulo: "Te proponemos la solución",
    texto: "Qué equipos conviene, dónde van y cuánto sale.",
  },
  {
    titulo: "Lo instalamos y configuramos",
    texto: "Queda funcionando y te mostramos cómo usarlo.",
  },
  {
    titulo: "Seguimos con vos",
    texto: "Damos soporte técnico después de la instalación.",
  },
];

export const PREGUNTAS_INICIO = [
  {
    pregunta: "¿Qué hace Discar?",
    respuesta:
      "Vendemos, instalamos y damos soporte a cámaras de seguridad, alarmas, porteros, videoporteros, cerraduras inteligentes, control de acceso, centrales telefónicas y redes. Vamos a domicilio. En el local también vendemos teléfonos, radios, cables, ventiladores, luces led, pilas y accesorios de computación. Y con Payway ayudamos a los comercios a cobrar con tarjeta en Tucumán, Salta, Jujuy, Catamarca y La Rioja.",
  },
  {
    pregunta: "¿Dónde están y en qué horario atienden?",
    respuesta:
      "En Córdoba 429, San Miguel de Tucumán. Lunes a viernes de 8:30 a 13 y de 17 a 20:30, sábados de 9 a 13.",
  },
  {
    pregunta: "¿Trabajan con edificios y empresas?",
    respuesta: "Sí. Trabajamos con consorcios, comercios, pymes, instituciones y casas particulares.",
  },
  {
    pregunta: "¿Hacen la instalación?",
    respuesta: "Sí. Te asesoramos, instalamos, configuramos y seguimos con soporte técnico.",
  },
];
