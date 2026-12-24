// Textos de la portada.
export const SEO_INICIO = {
  titulo: "Discar: seguridad, porteros y telefonía IP en Tucumán",
  descripcion:
    "Cámaras, porteros, control de acceso, centrales IP y redes para casas, edificios y empresas de Tucumán. Venta, instalación y soporte.",
};

// Botones sobre el edificio de la portada. x e y son porcentajes del dibujo.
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
    tono: "rojo",
    titulo: "La cámara ve",
    texto: "Domo, bullet, 360° o wifi. Mirás tu casa, tu local o tu edificio desde el celular.",
    slug: "camaras-de-seguridad",
    enlace: "Ver cámaras y CCTV",
  },
  {
    equipo: "portero",
    tono: "niebla",
    titulo: "El portero pregunta",
    texto: "Sabés quién toca antes de abrir, estés arriba o en la otra punta de la ciudad.",
    slug: "porteros-electricos",
    enlace: "Ver porteros e IP",
  },
  {
    equipo: "facial",
    tono: "rojo",
    titulo: "El acceso reconoce",
    texto: "Rostro, huella, tarjeta o clave. Cada persona entra donde le corresponde.",
    slug: "control-de-acceso",
    enlace: "Ver accesos y asistencia",
  },
  {
    equipo: "telefono",
    tono: "led",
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
