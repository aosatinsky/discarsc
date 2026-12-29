// Páginas por tipo de cliente. Cada una genera su página en /slug/.
import type { Sector } from "./tipos";

export const SECTORES: Sector[] = [
  {
    slug: "edificios-y-consorcios",
    nombre: "Edificios y consorcios",
    icono: "edificio",
    corta: "Porteros, cámaras, accesos y wifi para espacios comunes.",
    seo: {
      titulo: "Porteros, cámaras y accesos para edificios en Tucumán | Discar",
      descripcion:
        "Porteros, videoporteros, cámaras, acceso facial y wifi para edificios y consorcios de Tucumán. Una sola empresa para todo.",
    },
    h1: "Seguridad y comunicación para edificios y consorcios",
    bajada: "La entrada, la cochera, los palieres y la terraza, resueltos por una sola empresa.",
    imagen: {
      foto: "edificio",
    },
    respuesta: {
      pregunta: "¿Quién instala porteros y cámaras en edificios de Tucumán?",
      texto:
        "Discar trabaja con administradores y consorcios de Tucumán. Instalamos porteros eléctricos, videoporteros, cámaras, control de acceso con tarjeta o rostro y wifi en espacios comunes. Un solo proveedor para el proyecto, la instalación y el soporte técnico.",
    },
    opciones: {
      titulo: "Lugar por lugar",
      lista: [
        {
          titulo: "Entrada",
          texto: "Portero o videoportero, y acceso con rostro, tarjeta o clave.",
        },
        {
          titulo: "Palieres y ascensores",
          texto: "Cámaras domo con grabación.",
        },
        {
          titulo: "Cochera",
          texto: "Cámaras y control de quién entra y sale.",
        },
        {
          titulo: "SUM, gimnasio y terraza",
          texto: "Permisos por persona y horario.",
        },
        {
          titulo: "Encargado y administración",
          texto: "Internos, y cámaras a la vista desde el celular.",
        },
        {
          titulo: "Sala técnica",
          texto: "Red, grabador y equipos ordenados en un rack.",
        },
      ],
    },
    instalamos: [
      "porteros-electricos",
      "videoporteros",
      "control-de-acceso",
      "camaras-de-seguridad",
      "redes-y-wifi",
      "centrales-telefonicas",
    ],
    preseleccion: ["Portero", "Cámaras"],
    preguntas: [
      {
        pregunta: "¿Pasan presupuesto para presentar en asamblea?",
        respuesta: "Sí. Contanos la cantidad de departamentos y qué hay instalado hoy.",
      },
      {
        pregunta: "¿Se puede hacer por etapas?",
        respuesta: "Sí. Lo habitual es empezar por la entrada y después sumar cámaras y accesos.",
      },
      {
        pregunta: "¿Qué pasa cuando un inquilino se va?",
        respuesta: "Con tarjeta, clave o rostro, se da de baja a esa persona y listo.",
      },
    ],
  },
  {
    slug: "empresas-y-comercios",
    nombre: "Empresas y comercios",
    icono: "empresa",
    corta: "CCTV, asistencia, telefonía IP, redes, radios y cobros.",
    seo: {
      titulo: "Seguridad y telefonía para empresas en Tucumán | Discar",
      descripcion:
        "CCTV, control de personal, centrales IP, redes, radios y Payway para empresas y comercios de Tucumán. Proyecto, instalación y soporte.",
    },
    h1: "Tecnología para empresas, pymes y comercios",
    bajada: "Seguridad, control de personal, telefonía y red, con un solo equipo que responde.",
    imagen: {
      foto: "comercio",
    },
    respuesta: {
      pregunta: "¿Quién instala seguridad, telefonía y redes para empresas en Tucumán?",
      texto:
        "Discar equipa empresas, pymes y comercios de Tucumán con cámaras de seguridad, control de acceso y asistencia, centrales telefónicas IP, redes y radios. Diseñamos el proyecto, lo instalamos y damos soporte. También somos representantes de Payway para que cobres con tarjeta y QR.",
    },
    opciones: {
      titulo: "Según tu rubro",
      lista: [
        {
          titulo: "Comercio de barrio",
          texto: "Cámaras, alarma y cobros con Payway.",
        },
        {
          titulo: "Oficina y estudio",
          texto: "Central IP, red de datos y acceso con clave o huella.",
        },
        {
          titulo: "Gastronomía",
          texto: "Wifi para clientes, cámaras y cobro en la mesa.",
        },
        {
          titulo: "Consultorio",
          texto: "Videoportero, cámaras y central para la recepción.",
        },
        {
          titulo: "Depósito y taller",
          texto: "CCTV, reloj de asistencia y handies.",
        },
        {
          titulo: "Varias sucursales",
          texto: "Internos entre locales y todas las cámaras en una pantalla.",
        },
      ],
    },
    instalamos: [
      "camaras-de-seguridad",
      "control-de-acceso",
      "centrales-telefonicas",
      "redes-y-wifi",
      "porteros-electricos",
      "payway",
    ],
    preseleccion: ["Cámaras", "Control de asistencia"],
    preguntas: [
      {
        pregunta: "¿Hacen el proyecto completo?",
        respuesta: "Sí: relevamiento, propuesta, equipos, instalación, configuración y soporte.",
      },
      {
        pregunta: "¿Emiten factura?",
        respuesta: "Sí. La razón social es DISCAR S.A.S.",
      },
      {
        pregunta: "¿Trabajan con más de una sucursal?",
        respuesta:
          "Sí. Con una red y una central IP, las sucursales se llaman por interno y las cámaras se ven en un solo lugar.",
      },
    ],
  },
  {
    slug: "casas",
    nombre: "Casas",
    icono: "casa",
    corta: "Cámaras wifi, videoporteros, alarmas y wifi en cada rincón.",
    seo: {
      titulo: "Cámaras, alarmas y porteros para casas en Tucumán | Discar",
      descripcion:
        "Cámaras wifi, videoporteros, alarmas, cerraduras inteligentes y mejor wifi para tu casa en Tucumán. Te lo instalamos.",
    },
    h1: "Seguridad y wifi para tu casa",
    bajada: "Mirá quién toca, qué pasa en el patio y si llegaron los chicos. Desde el celular.",
    imagen: {
      foto: "casa",
    },
    respuesta: {
      pregunta: "¿Cómo proteger una casa en Tucumán sin gastar de más?",
      texto:
        "Conviene empezar por la entrada: un videoportero y una cámara exterior. Después se pueden sumar una alarma, una cerradura inteligente y cámaras interiores. En Discar, Córdoba 429, te ayudamos a elegir y lo instalamos en tu casa.",
    },
    opciones: {
      titulo: "Por dónde empezar",
      lista: [
        {
          titulo: "La entrada",
          texto: "Videoportero o portero eléctrico con apertura.",
        },
        {
          titulo: "El patio y la vereda",
          texto: "Cámara exterior wifi con aviso al celular.",
        },
        {
          titulo: "Puertas y ventanas",
          texto: "Alarma inalámbrica con sensores.",
        },
        {
          titulo: "La cerradura",
          texto: "Inteligente, con huella, clave o aplicación.",
        },
        {
          titulo: "El wifi",
          texto: "Más alcance para que las cámaras y la tele no se corten.",
        },
        {
          titulo: "Hogar inteligente",
          texto: "Luces, enchufes y persianas desde el celular.",
          pagina: "hogar-inteligente",
        },
      ],
    },
    instalamos: [
      "camaras-de-seguridad",
      "videoporteros",
      "cerraduras-inteligentes",
      "redes-y-wifi",
      "alarmas",
      "servicio-tecnico-a-domicilio",
    ],
    preseleccion: ["Cámaras", "Videoportero"],
    preguntas: [
      {
        pregunta: "¿Tengo que romper paredes?",
        respuesta:
          "Con equipos inalámbricos, casi nunca. Si hace falta cable, buscamos el recorrido más corto y prolijo.",
      },
      {
        pregunta: "¿Puedo instalarlo yo?",
        respuesta: "Muchos equipos wifi sí. Te explicamos cómo o lo instalamos nosotros.",
      },
    ],
  },
  {
    slug: "industrias-e-instituciones",
    nombre: "Industrias e instituciones",
    icono: "industria",
    corta: "CCTV, radios, asistencia y redes para lugares con mucha gente.",
    seo: {
      titulo: "CCTV, radios y accesos para industrias en Tucumán | Discar",
      descripcion:
        "CCTV, control de personal, radios, redes y telefonía IP para plantas, clínicas, escuelas, hoteles y barrios de Tucumán.",
    },
    h1: "Tecnología para industrias e instituciones",
    bajada: "Mucha gente, muchas puertas y varios turnos. Todo controlado y comunicado.",
    imagen: {
      foto: "industria",
    },
    respuesta: {
      pregunta: "¿Quién instala CCTV, radios y control de personal para industrias en Tucumán?",
      texto:
        "Discar equipa plantas industriales, clínicas, escuelas, hoteles y barrios cerrados de Tucumán. Instalamos cámaras de seguridad, control de acceso y asistencia, centrales telefónicas, redes y equipos de radio. Relevamos el lugar, armamos la propuesta y seguimos con el soporte técnico.",
    },
    opciones: {
      titulo: "Cada lugar, su solución",
      lista: [
        {
          titulo: "Plantas y depósitos",
          texto: "CCTV, reloj de personal y radios para coordinar turnos y cargas.",
        },
        {
          titulo: "Citrícolas, ingenios y campo",
          texto: "Radios de largo alcance, cámaras solares y accesos en portones.",
        },
        {
          titulo: "Clínicas y sanatorios",
          texto: "Central con menú de voz, internos por área y accesos restringidos.",
        },
        {
          titulo: "Escuelas y universidades",
          texto: "Porteros, cámaras en ingresos y comunicación entre edificios.",
        },
        {
          titulo: "Hoteles",
          texto: "Teléfonos en habitaciones, wifi para huéspedes y cámaras.",
        },
        {
          titulo: "Barrios cerrados",
          texto: "Control de ingreso, cámaras perimetrales y radios para la guardia.",
        },
      ],
    },
    instalamos: [
      "camaras-de-seguridad",
      "control-de-acceso",
      "centrales-telefonicas",
      "redes-y-wifi",
      "porteros-electricos",
      "productos",
    ],
    preseleccion: ["Cámaras", "Control de asistencia", "Radios"],
    preguntas: [
      {
        pregunta: "¿Pueden trabajar sin frenar la actividad?",
        respuesta: "Lo planificamos con vos: horarios, sectores y etapas, para interferir lo menos posible.",
      },
      {
        pregunta: "¿Venden y programan radios?",
        respuesta: "Sí. Trabajamos con equipos portátiles y bases, y los programamos según tu operación.",
      },
      {
        pregunta: "¿Hacen relevamiento antes de presupuestar?",
        respuesta:
          "Sí. Para lugares grandes conviene ver los accesos, las distancias y la red existente antes de definir equipos.",
      },
    ],
  },
];
