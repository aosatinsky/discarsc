// Productos, Soporte técnico, Payway y Contacto.
export const PRODUCTOS = {
  slug: "productos",
  nombre: "Productos",
  icono: "radio",
  corta: "Teléfonos, radios, alarmas y tecnología, para llevar o encargar.",
  seo: {
    titulo: "Telefonía, radios, alarmas y tecnología en Tucumán | Discar",
    descripcion:
      "Teléfonos, handies, radios, alarmas, hogar inteligente, redes y accesorios. Vení a vernos a Córdoba 429, San Miguel de Tucumán.",
  },
  h1: "Telefonía, radios y tecnología",
  respuesta: {
    pregunta: "¿Dónde comprar teléfonos, handies y alarmas en Tucumán?",
    texto:
      "En Discar, Córdoba 429, San Miguel de Tucumán. Vendemos telefonía, radios, alarmas, cámaras, equipos de red, hogar inteligente y accesorios. Te ayudamos a elegir y, si hace falta, lo instalamos. Atendemos de lunes a viernes de 8:30 a 13 y de 17 a 20:30, y sábados de 9 a 13.",
  },
  preguntas: [
    {
      pregunta: "¿Cómo sé el precio?",
      respuesta:
        "Escribinos por WhatsApp con lo que buscás. Te respondemos con opciones, precio y disponibilidad del día.",
    },
    {
      pregunta: "¿Me ayudan a elegir?",
      respuesta: "Sí. Contanos para qué lo necesitás y te recomendamos lo que te sirve, sin venderte de más.",
    },
    {
      pregunta: "¿Lo pueden instalar?",
      respuesta: "Sí, si es un equipo que lleva instalación. También podés llevarlo e instalarlo vos.",
    },
    {
      pregunta: "¿Consiguen repuestos o equipos por encargo?",
      respuesta: "Muchas veces sí. Mandanos marca, modelo o una foto y lo buscamos.",
    },
  ],
};

export const SOPORTE = {
  slug: "soporte-tecnico",
  nombre: "Soporte técnico",
  icono: "service",
  corta: "Revisamos teléfonos, radios, porteros, cámaras y redes.",
  seo: {
    titulo: "Soporte técnico en Tucumán: telefonía y radios | Discar",
    descripcion:
      "Soporte técnico de centrales, teléfonos, radios, porteros, cámaras y redes en Tucumán. Traé tu equipo a Córdoba 429.",
  },
  h1: "Soporte técnico en Tucumán",
  respuesta: {
    pregunta: "¿Dónde llevar a reparar un teléfono, un portero o un handy en Tucumán?",
    texto:
      "En Discar, Córdoba 429, San Miguel de Tucumán, damos soporte técnico a centrales telefónicas, teléfonos, radios, porteros, cámaras, controles de acceso y redes. Atendemos de lunes a viernes de 8:30 a 13 y de 17 a 20:30, y sábados de 9 a 13.",
  },
  revisamos: [
    {
      titulo: "Centrales y teléfonos",
      texto: "Panasonic, Nexo, Motorola y otras marcas.",
    },
    {
      titulo: "Radios y handies",
      texto: "Programación, accesorios y reparación.",
    },
    {
      titulo: "Porteros y videoporteros",
      texto: "No suena, no abre o no se escucha.",
    },
    {
      titulo: "Cámaras y grabadores",
      texto: "Sin imagen, sin grabar o sin acceso desde el celular.",
    },
    {
      titulo: "Control de acceso",
      texto: "Altas, bajas y equipos que no responden.",
    },
    {
      titulo: "Redes y wifi",
      texto: "Cortes, zonas sin señal y equipos mal configurados.",
    },
  ],
  preguntas: [
    {
      pregunta: "¿Atienden terminales Payway?",
      respuesta: "Sí. Vení al local con la terminal, en el horario de atención, y te damos soporte en el momento.",
    },
    {
      pregunta: "¿Reparan equipos que no compré ahí?",
      respuesta: "Consultanos con marca, modelo y falla. Te decimos si podemos revisarlo.",
    },
    {
      pregunta: "¿Tengo que llevar el equipo?",
      respuesta:
        "Lo portátil, sí: teléfonos, radios y handies. Si es algo instalado, como un portero, una cámara o una alarma, vamos a domicilio.",
    },
  ],
};

export const PAYWAY = {
  slug: "payway",
  nombre: "Payway",
  icono: "posnet",
  corta: "Cobrá con tarjeta y QR en tu negocio.",
  seo: {
    titulo: "Payway en Tucumán, Salta, Jujuy, Catamarca y La Rioja | Discar",
    descripcion:
      "Cobrá con tarjeta, QR y sin contacto en tu negocio. Más rápido que por el banco y con soporte en el momento. Payway en cinco provincias.",
  },
  h1: "Cobrá con tarjeta en tu negocio",
  respuesta: {
    pregunta: "¿Cómo hago para cobrar con tarjeta en mi negocio?",
    texto:
      "Con Discar y Payway, tu comercio cobra con débito, crédito, QR y pagos sin contacto. Nos escribís por WhatsApp al 381 593-8628, te decimos qué documentación hace falta y hacemos el alta con vos. Es más rápido que tramitarlo por el banco y, si algo falla, venís a Córdoba 429 y te damos soporte en el momento. Atendemos comercios de Tucumán, Salta, Jujuy, Catamarca y La Rioja.",
  },
  pasos: [
    { titulo: "Nos escribís", texto: "Con tu rubro y tu provincia alcanza para empezar." },
    { titulo: "Hacemos el alta con vos", texto: "Te decimos qué documentación hace falta y seguimos el trámite." },
    { titulo: "Empezás a cobrar", texto: "Con tu terminal lista para tarjeta, QR y sin contacto." },
  ],
  // Datos publicados por Payway en payway.com.ar/terminales-punto-venta
  terminal: [
    { titulo: "Inalámbrica", texto: "La llevás a la mesa o al mostrador." },
    { titulo: "Wifi, Bluetooth y 4G", texto: "Con los datos móviles incluidos." },
    { titulo: "Pantalla de 5 pulgadas", texto: "Con sistema Android, como un celular." },
    { titulo: "Batería de larga duración", texto: "Para trabajar sin estar enchufado." },
  ],
  incluye: [
    { titulo: "Tarjetas", texto: "Débito y crédito de las principales marcas." },
    { titulo: "QR", texto: "Tus clientes pagan con su billetera digital." },
    { titulo: "Sin contacto", texto: "Con tarjeta, celular o reloj." },
    { titulo: "Cuotas", texto: "Con los planes que ofrece Payway." },
    { titulo: "Control de ventas", texto: "Consultás los movimientos en Mi Payway." },
    { titulo: "Alta", texto: "Te decimos qué documentación hace falta." },
  ],
  preguntas: [
    {
      pregunta: "¿Por qué con Discar y no por el banco?",
      respuesta:
        "Porque es más rápido. Hablás directo con nosotros, te decimos qué hace falta y seguimos el alta hasta que empezás a cobrar. Y si después tenés un problema con la terminal, venís al local y lo vemos en el momento.",
    },
    {
      pregunta: "¿Discar es Payway?",
      respuesta:
        "No. Discar es una empresa tucumana que actúa como representante de Payway en Tucumán, Salta, Jujuy, Catamarca y La Rioja.",
    },
    {
      pregunta: "¿En qué provincias trabajan con Payway?",
      respuesta:
        "En Tucumán, Salta, Jujuy, Catamarca y La Rioja. Escribinos por WhatsApp desde donde estés y coordinamos el alta de tu terminal.",
    },
    {
      pregunta: "¿Es lo mismo que un posnet?",
      respuesta:
        "Cumple la misma función: cobrar con tarjeta. Mucha gente le dice posnet a cualquier terminal, pero Posnet es otra marca. Nosotros trabajamos con las terminales de Payway.",
    },
    {
      pregunta: "¿Qué costos y plazos tiene?",
      respuesta: "Dependen del plan y del rubro. Escribinos y te pasamos las condiciones vigentes.",
    },
    {
      pregunta: "¿Dan soporte si mi terminal ya es de Payway?",
      respuesta:
        "Sí. Traela a Córdoba 429, San Miguel de Tucumán, y te damos soporte en el momento. Si estás lejos, escribinos por WhatsApp con el modelo y el mensaje que aparece. Payway también atiende en el 0810 333 0300, todos los días de 8 a 21.",
    },
  ],
};

export const CONTACTO = {
  slug: "contacto",
  nombre: "Contacto",
  icono: "ubicacion",
  corta: "",
  seo: {
    titulo: "Contacto, horarios y cómo llegar | Discar Tucumán",
    descripcion:
      "Córdoba 429, San Miguel de Tucumán. Lunes a viernes 8:30 a 13 y 17 a 20:30, sábados 9 a 13. WhatsApp 381 593-8628.",
  },
  h1: "Estamos en Córdoba 429",
};
