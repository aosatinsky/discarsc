// Las especialidades. Son nueve y la grilla va de a tres: si sumás, que no quede una sola en la última fila. Cada una genera su página en /slug/.
import type { Solucion } from "./tipos";

export const SOLUCIONES: Solucion[] = [
  {
    slug: "camaras-de-seguridad",
    nombre: "Cámaras y CCTV",
    icono: "camara",
    corta: "Todo tipo de cámaras, para ver tu casa, tu comercio o tu edificio desde el celular.",
    seo: {
      titulo: "Cámaras de seguridad en Tucumán: venta e instalación | Discar",
      descripcion:
        "Cámaras domo, wifi, IP y CCTV para casas, comercios y edificios. Las instalamos en Tucumán. Imou y Hikvision. Córdoba 429.",
    },
    h1: "Cámaras de seguridad y CCTV en Tucumán",
    bajada: "Todo tipo de cámaras, instaladas y configuradas para que las veas desde el celular.",
    imagen: {
      foto: "instalador",
    },
    respuesta: {
      pregunta: "¿Dónde comprar e instalar cámaras de seguridad en Tucumán?",
      texto:
        "En Discar, Córdoba 429, San Miguel de Tucumán. Vendemos, instalamos y configuramos cámaras de seguridad y sistemas de CCTV para casas, comercios, edificios y empresas. Trabajamos con Imou, Ezviz y Hikvision, desde una cámara wifi hasta sistemas con grabador y varias cámaras.",
    },
    opciones: {
      titulo: "Qué cámara va en cada lugar",
      lista: [
        {
          titulo: "Domo",
          texto: "Para techos de locales, pasillos y palieres. Discreta y difícil de golpear.",
        },
        {
          titulo: "Bullet",
          texto: "Para veredas, patios y estacionamientos. Mira lejos y se nota, que también previene.",
        },
        {
          titulo: "Motorizada o 360°",
          texto: "Gira, sigue el movimiento y cubre un espacio grande con un solo equipo.",
        },
        {
          titulo: "Wifi",
          texto: "Se conecta a tu red. Ideal para departamentos y casas.",
        },
        {
          titulo: "IP y CCTV cableado",
          texto: "Imagen estable las 24 horas para edificios, depósitos y empresas.",
        },
        {
          titulo: "Solar",
          texto: "Para quintas, obras y lugares sin electricidad.",
        },
        {
          titulo: "Con luz, audio y sirena",
          texto: "Hablás desde el celular y avisa si alguien entra.",
        },
        {
          titulo: "Color nocturno y patentes",
          texto: "Modelos que ven color de noche o leen patentes en accesos.",
        },
        {
          titulo: "Grabadores DVR y NVR",
          texto: "Guardan los videos y muestran todas las cámaras juntas.",
        },
      ],
    },
    ejemplos: [
      {
        titulo: "Una casa o un departamento",
        icono: "casa",
        incluye: [
          "Una cámara en la entrada y otra adentro",
          "Aviso en el celular si hay movimiento",
          "Grabación guardada, sin cables de video",
        ],
      },
      {
        titulo: "Un comercio",
        icono: "empresa",
        incluye: [
          "Cámaras en caja, ingreso, salón y depósito",
          "Grabador para revisar días anteriores",
          "Vista en vivo desde donde estés",
        ],
      },
      {
        titulo: "Un edificio o una planta",
        icono: "edificio",
        incluye: [
          "Cámaras en ingresos, palieres y cochera",
          "Grabador y red en un solo gabinete",
          "Pantalla para la guardia o el encargado",
        ],
      },
    ],
    marcas: ["Hikvision", "Imou", "Ezviz"],
    preguntas: [
      {
        pregunta: "¿Instalan las cámaras?",
        respuesta: "Sí. Definimos con vos los lugares, las instalamos y dejamos la aplicación andando en tu celular.",
      },
      {
        pregunta: "¿Puedo ver las cámaras desde el celular?",
        respuesta: "Sí. Las cámaras wifi, IP y los grabadores conectados a internet se ven desde una aplicación.",
      },
      {
        pregunta: "¿Qué conviene, wifi o cableadas?",
        respuesta:
          "Para una casa o un departamento, muchas veces alcanza con wifi. Para edificios, depósitos o más de cuatro cámaras, conviene un sistema cableado con grabador.",
      },
      {
        pregunta: "¿Puedo sumar cámaras a un sistema que ya tengo?",
        respuesta: "Depende del grabador. Mandanos una foto de la etiqueta y te decimos qué es compatible.",
      },
    ],
    relacionadas: ["alarmas", "videoporteros", "redes-y-wifi"],
  },
  {
    slug: "porteros-electricos",
    nombre: "Porteros e IP",
    icono: "portero",
    corta: "Desde el kit para una casa hasta porteros IP y acceso facial para todo un edificio.",
    seo: {
      titulo: "Porteros eléctricos e IP en Tucumán | Discar",
      descripcion:
        "Porteros eléctricos, porteros IP y acceso facial para casas, edificios y empresas de Tucumán. Venta, instalación y soporte.",
    },
    h1: "Porteros eléctricos e IP en Tucumán",
    bajada: "Desde el kit para tu casa hasta un sistema IP con acceso facial para todo el edificio.",
    imagen: {
      foto: "portero",
    },
    respuesta: {
      pregunta: "¿Quién instala porteros eléctricos en Tucumán?",
      texto:
        "Discar vende, instala y da soporte a porteros eléctricos para casas, edificios y empresas en San Miguel de Tucumán. Trabajamos con kits para casas, teléfonos internos y sistemas IP que llaman al celular y abren con tarjeta, clave o reconocimiento facial. Estamos en Córdoba 429.",
    },
    opciones: {
      titulo: "Elegí según el lugar",
      lista: [
        {
          titulo: "Kit para casa",
          texto: "Un frente de calle y un teléfono interno. Atendés y abrís desde adentro.",
        },
        {
          titulo: "Portero para edificios",
          texto: "Un frente con todos los departamentos y un teléfono en cada uno.",
        },
        {
          titulo: "Portero IP",
          texto: "Usa la red de datos y puede llamar al celular del vecino.",
        },
        {
          titulo: "Con acceso facial",
          texto: "El propietario entra con el rostro; la visita llama al departamento.",
        },
        {
          titulo: "Con tarjeta, llavero o clave",
          texto: "Se dan de alta y de baja sin cambiar la cerradura.",
        },
        {
          titulo: "Renovación del sistema viejo",
          texto: "Revisamos qué se puede aprovechar del cableado antes de cambiar todo.",
        },
      ],
    },
    ejemplos: [
      {
        titulo: "Una casa",
        icono: "casa",
        incluye: ["Frente de calle resistente", "Teléfono adentro para atender", "Cerradura que abre con un botón"],
      },
      {
        titulo: "Un edificio",
        icono: "edificio",
        incluye: [
          "Frente con un botón o código por departamento",
          "Un teléfono interno en cada unidad",
          "Ingreso con tarjeta, clave o rostro",
        ],
      },
      {
        titulo: "Una oficina o empresa",
        icono: "empresa",
        incluye: ["Portero que suena en recepción", "Aviso al celular fuera de horario", "Apertura a distancia"],
      },
    ],
    marcas: ["Commax", "Netyer"],
    preguntas: [
      {
        pregunta: "¿Trabajan con edificios y consorcios?",
        respuesta:
          "Sí. Proponemos porteros con audio, con video o IP según la cantidad de departamentos y el estado del cableado.",
      },
      {
        pregunta: "¿Se puede atender el portero desde el celular?",
        respuesta: "Sí, con un portero IP o wifi conectado a internet.",
      },
      {
        pregunta: "¿Tienen teléfonos internos de repuesto?",
        respuesta: "Sí. Mandanos marca y modelo o una foto del frente y del teléfono para buscar el compatible.",
      },
      {
        pregunta: "¿Se puede sumar una cerradura eléctrica?",
        respuesta: "Sí. Vendemos cerraduras de pestillo y magnéticas, y las conectamos al portero.",
      },
      {
        pregunta: "¿Reparan porteros que ya están instalados?",
        respuesta: "Sí, vamos a domicilio a casas, edificios y empresas. Mandanos una foto y contanos qué le pasa.",
      },
    ],
    relacionadas: ["videoporteros", "servicio-tecnico-a-domicilio", "edificios-y-consorcios"],
  },
  {
    slug: "videoporteros",
    nombre: "Videoporteros",
    icono: "videoportero",
    corta: "Mirá quién toca antes de abrir, en la pantalla o en el celular.",
    seo: {
      titulo: "Videoporteros en Tucumán para casas y edificios | Discar",
      descripcion:
        "Videoporteros con monitor, wifi e IP. Mirá quién toca antes de abrir. Instalación en casas y edificios de Tucumán.",
    },
    h1: "Videoporteros en Tucumán",
    bajada: "Mirá quién toca antes de abrir, desde la pantalla de tu casa o desde el celular.",
    imagen: {
      equipo: "monitor",
    },
    respuesta: {
      pregunta: "¿Qué videoportero conviene para una casa o un edificio?",
      texto:
        "Para una casa alcanza con un frente de calle con cámara y un monitor adentro. En un edificio conviene un sistema con un monitor por departamento, o uno IP que llame al celular de cada vecino. En Discar, Córdoba 429, San Miguel de Tucumán, te asesoramos e instalamos los dos.",
    },
    opciones: {
      titulo: "Opciones de videoportería",
      lista: [
        {
          titulo: "Kit para casa",
          texto: "Monitor color, frente con cámara y apertura de puerta.",
        },
        {
          titulo: "Con varios monitores",
          texto: "Uno en la cocina y otro arriba, con el mismo frente.",
        },
        {
          titulo: "Wifi o IP",
          texto: "Contestás desde el celular aunque no estés en casa.",
        },
        {
          titulo: "Para edificios",
          texto: "Un frente de calle común y un monitor en cada departamento.",
        },
        {
          titulo: "Con cámara extra",
          texto: "Sumás otra vista: cochera, patio o segunda entrada.",
        },
        {
          titulo: "Frente antivandálico",
          texto: "Metálico, para la calle y accesos expuestos.",
        },
      ],
    },
    ejemplos: [
      {
        titulo: "Una casa con una entrada",
        icono: "casa",
        incluye: [
          "Frente de calle con cámara",
          "Monitor en la cocina o el living",
          "Apertura de la puerta desde el monitor",
        ],
      },
      {
        titulo: "Una casa grande",
        icono: "casa",
        incluye: [
          "Dos monitores, arriba y abajo",
          "Cámara extra en la cochera o el patio",
          "Llamada al celular si no estás",
        ],
      },
      {
        titulo: "Un edificio",
        icono: "edificio",
        incluye: [
          "Un frente común con cámara",
          "Monitor o aplicación por departamento",
          "Se instala por etapas si hace falta",
        ],
      },
    ],
    marcas: ["Commax", "Porterito"],
    preguntas: [
      {
        pregunta: "¿Puedo cambiar un portero común por un videoportero?",
        respuesta:
          "Muchas veces sí. Hay que revisar el cableado; en algunos casos se aprovecha y en otros conviene pasar cable nuevo.",
      },
      {
        pregunta: "¿Se ve de noche?",
        respuesta: "Sí. Los frentes de calle traen luz para ver de cerca en la oscuridad.",
      },
      {
        pregunta: "¿Se puede abrir la puerta desde el monitor?",
        respuesta: "Sí, si la puerta tiene cerradura eléctrica. También la vendemos y la instalamos.",
      },
    ],
    relacionadas: ["porteros-electricos", "camaras-de-seguridad", "edificios-y-consorcios"],
  },
  {
    slug: "control-de-acceso",
    nombre: "Accesos y asistencia",
    icono: "facial",
    corta: "Rostro, huella, tarjeta o clave. Sabés quién entra, a dónde y a qué hora.",
    seo: {
      titulo: "Control de acceso y asistencia en Tucumán | Discar",
      descripcion:
        "Reconocimiento facial, huella, tarjeta y clave. Control de acceso y relojes de personal para empresas y edificios de Tucumán.",
    },
    h1: "Control de acceso y asistencia en Tucumán",
    bajada: "Rostro, huella, tarjeta o clave. Sabés quién entra, a dónde y a qué hora.",
    imagen: {
      equipo: "facial",
    },
    respuesta: {
      pregunta: "¿Quién instala control de acceso y reloj de asistencia en Tucumán?",
      texto:
        "Discar vende, instala y configura control de acceso y de asistencia para empresas, edificios e instituciones de Tucumán. Trabajamos con terminales Hikvision y ZKTeco que reconocen rostro, huella, tarjeta o clave, y con cerraduras magnéticas y de pestillo. Estamos en Córdoba 429, San Miguel de Tucumán.",
    },
    opciones: {
      titulo: "Cómo se puede entrar",
      lista: [
        {
          titulo: "Reconocimiento facial",
          texto: "Entrás sin tocar nada. Rápido para plantas y edificios con mucho movimiento.",
        },
        {
          titulo: "Huella digital",
          texto: "Para puestos fijos y depósitos. Nadie presta la huella.",
        },
        {
          titulo: "Tarjeta y llavero",
          texto: "Se entregan, se bloquean y se reemplazan en el momento.",
        },
        {
          titulo: "Clave y teclado",
          texto: "Simple para consultorios, estudios y espacios compartidos.",
        },
        {
          titulo: "Reloj de asistencia",
          texto: "Registra entradas y salidas del personal y permite bajar los informes.",
        },
        {
          titulo: "Cerraduras eléctricas",
          texto: "Magnéticas, de pestillo o autónomas, según la puerta.",
        },
        {
          titulo: "Gestión a distancia",
          texto: "Teclados con internet para abrir y administrar usuarios desde el celular.",
        },
        {
          titulo: "Portones y barreras",
          texto: "Un equipo con chip reconoce tu número: llamás desde el celular y abre.",
        },
        {
          titulo: "Una sola puerta",
          texto: "Una cerradura inteligente, con huella, clave o tarjeta, suele alcanzar.",
        },
      ],
    },
    ejemplos: [
      {
        titulo: "Una oficina o un estudio",
        icono: "empresa",
        incluye: [
          "Clave o huella en la puerta",
          "Cerradura magnética y botón de salida",
          "Altas y bajas en el momento",
        ],
      },
      {
        titulo: "Un edificio",
        icono: "edificio",
        incluye: [
          "Rostro o tarjeta para cada vecino",
          "Permisos para cochera, SUM y terraza",
          "Registro de quién entró y cuándo",
        ],
      },
      {
        titulo: "Una empresa con personal",
        icono: "industria",
        incluye: [
          "Reloj con rostro, huella o tarjeta",
          "Turnos y horarios del personal",
          "Datos listos para liquidar sueldos",
        ],
      },
    ],
    marcas: ["Hikvision", "ZKTeco"],
    preguntas: [
      {
        pregunta: "¿Sirve para controlar el horario del personal?",
        respuesta:
          "Sí. Los relojes biométricos registran entradas y salidas y permiten descargar los datos para liquidar.",
      },
      {
        pregunta: "¿Qué pasa si alguien pierde la tarjeta?",
        respuesta: "Se da de baja esa tarjeta y se entrega otra. No hace falta cambiar la cerradura.",
      },
      {
        pregunta: "¿Se puede usar en un edificio?",
        respuesta: "Sí, en la entrada, la cochera, el gimnasio o la terraza, con permisos distintos para cada vecino.",
      },
      {
        pregunta: "¿Puedo abrir el portón desde el celular?",
        respuesta:
          "Sí. Se conecta un controlador con un chip de celular al motor del portón, a la barrera o a la cerradura. Llamás, reconoce tu número y abre, estés donde estés. Solo pueden abrir los números que autorizás.",
      },
      {
        pregunta: "¿Funciona a la intemperie?",
        respuesta: "Hay lectores preparados para exterior. Contanos dónde va y te recomendamos el indicado.",
      },
    ],
    relacionadas: ["cerraduras-inteligentes", "porteros-electricos", "camaras-de-seguridad"],
  },
  {
    slug: "cerraduras-inteligentes",
    nombre: "Cerraduras inteligentes",
    icono: "cerradura",
    corta: "Abrís con la huella, una clave o una tarjeta. Las vendemos y las instalamos.",
    seo: {
      titulo: "Cerraduras inteligentes en Tucumán, con instalación | Discar",
      descripcion:
        "Cerraduras con huella, clave y tarjeta para casas, alquileres y oficinas de Tucumán. Te decimos cuál va en tu puerta y la instalamos. Córdoba 429.",
    },
    h1: "Cerraduras inteligentes en Tucumán",
    bajada: "Entrás con la huella, una clave o una tarjeta. Vemos cuál va en tu puerta y te la dejamos colocada.",
    imagen: {
      foto: "cerradura",
    },
    respuesta: {
      pregunta: "¿Dónde comprar e instalar una cerradura inteligente en Tucumán?",
      texto:
        "En Discar, Córdoba 429, San Miguel de Tucumán. Vendemos e instalamos cerraduras inteligentes para casas, oficinas y edificios, que abren con huella, clave, tarjeta o celular según el modelo. Mandanos una foto de tu puerta y te decimos cuál le va y si hay que adaptar algo.",
    },
    opciones: {
      titulo: "Cómo podés abrir",
      lista: [
        {
          titulo: "Huella",
          texto: "Lo más rápido para la familia. Se carga la de cada persona.",
        },
        {
          titulo: "Clave",
          texto: "Útil para quien no quiere llevar nada encima. La cambiás cuando quieras.",
        },
        {
          titulo: "Tarjeta",
          texto: "Para chicos, personas mayores o visitas frecuentes. Si se pierde, se da de baja.",
        },
        {
          titulo: "Celular",
          texto: "Desde la aplicación, según el modelo. Algunas también muestran quién entró.",
          pagina: "hogar-inteligente",
        },
        {
          titulo: "Llave de respaldo",
          texto: "Muchos modelos traen una llave común para emergencias. Guardala fuera de tu casa.",
        },
        {
          titulo: "Solo la puerta o todo un lugar",
          texto: "Si son varias puertas o mucho personal, conviene un control de acceso.",
        },
      ],
    },
    ejemplos: [
      {
        titulo: "Una casa",
        icono: "casa",
        incluye: ["Huella para cada uno de la familia", "Una clave para quien trabaja en casa", "Llave de respaldo"],
      },
      {
        titulo: "Un departamento en alquiler",
        icono: "edificio",
        incluye: [
          "Una clave nueva para cada huésped",
          "Sin juntarse para entregar la llave",
          "Sin cambiar la cerradura si no la devuelven",
        ],
      },
      {
        titulo: "Una oficina o un consultorio",
        icono: "empresa",
        incluye: [
          "Una clave o tarjeta por persona",
          "Altas y bajas sin hacer copias de llaves",
          "Se puede sumar un videoportero",
        ],
      },
    ],
    marcas: ["Ezviz"],
    preguntas: [
      {
        pregunta: "¿Qué pasa si se queda sin pilas?",
        respuesta:
          "Suelen avisar con tiempo cuando queda poca batería. Si igual se agota, muchos modelos abren con una llave común. Antes de que la compres te mostramos cómo se abre la tuya en una emergencia.",
      },
      {
        pregunta: "¿Funciona si se corta la luz o internet?",
        respuesta:
          "Sí. Trabajan con pilas o batería, así que un corte de luz no las afecta. La huella, la clave y la tarjeta tampoco necesitan internet. Solo hace falta para manejarlas a distancia desde el celular, en los modelos que lo permiten.",
      },
      {
        pregunta: "¿Sirve para mi puerta?",
        respuesta:
          "Depende del material, del espesor y de la cerradura que tenés hoy. Mandanos por WhatsApp una foto del frente, otra del canto y el espesor en centímetros, y te decimos cuál va.",
      },
      {
        pregunta: "¿Hay que cambiar la puerta?",
        respuesta:
          "Casi siempre se usa la misma. A veces hay que agrandar el hueco o tapar el agujero de la cerradura vieja. Te lo decimos antes de empezar.",
      },
      {
        pregunta: "¿Puedo darle acceso a alguien por unos días?",
        respuesta:
          "Sí. Le creás una clave y la borrás cuando se va. Algunos modelos hacen claves que vencen solas: si es para un alquiler, pedí uno de esos.",
      },
    ],
    relacionadas: ["videoporteros", "control-de-acceso", "alarmas"],
  },
  {
    slug: "centrales-telefonicas",
    nombre: "Centrales telefónicas e IP",
    icono: "central",
    corta: "Centrales analógicas e IP, internos remotos y atención ordenada de llamadas.",
    seo: {
      titulo: "Centrales telefónicas e IP en Tucumán | Discar",
      descripcion:
        "Centrales Panasonic y Nexo, telefonía IP y teléfonos Motorola para empresas de Tucumán. Venta, instalación y soporte.",
    },
    h1: "Centrales telefónicas e IP en Tucumán",
    bajada: "Que ninguna llamada se pierda: internos, menú de voz, colas de atención y oficina remota.",
    imagen: {
      foto: "oficina",
    },
    respuesta: {
      pregunta: "¿Quién vende e instala centrales telefónicas en Tucumán?",
      texto:
        "Discar vende, instala y da soporte a centrales telefónicas analógicas e IP en Tucumán, desde Córdoba 429. Trabajamos con Panasonic y Nexo y con teléfonos IP Motorola, para oficinas, clínicas, hoteles, edificios y comercios. Empezamos en telefonía y hoy es una de nuestras especialidades.",
    },
    opciones: {
      titulo: "De la central clásica a la telefonía IP",
      lista: [
        {
          titulo: "Central analógica",
          texto: "Para casas grandes, consultorios y comercios con pocas líneas.",
        },
        {
          titulo: "Central IP",
          texto: "Usa la red de datos. Sumás internos sin pasar cable telefónico.",
        },
        {
          titulo: "Central híbrida",
          texto: "Aprovecha tus líneas y teléfonos actuales y agrega IP de a poco.",
        },
        {
          titulo: "Internos remotos",
          texto: "Atendés desde tu casa o en otra sucursal como si estuvieras en la oficina.",
        },
        {
          titulo: "Colas y mensajes de espera",
          texto: "Ordena las llamadas y avisa a quién le toca.",
        },
        {
          titulo: "Grabación y registro",
          texto: "Consultás quién llamó, cuándo y qué se habló.",
        },
        {
          titulo: "Teléfonos IP",
          texto: "De escritorio, para recepción y para salas de reunión.",
        },
        {
          titulo: "Vinchas y auriculares",
          texto: "Para quien atiende todo el día y necesita las manos libres.",
        },
        {
          titulo: "Intercomunicador de ventanilla",
          texto: "Para que se escuche claro a través del vidrio en farmacias, clínicas y bancos.",
        },
      ],
    },
    ejemplos: [
      {
        titulo: "Un consultorio o estudio",
        icono: "empresa",
        incluye: ["Un número, varios internos", "Mensaje de bienvenida y espera", "Desvío al celular fuera de hora"],
      },
      {
        titulo: "Una pyme",
        icono: "edificio",
        incluye: [
          "Menú de voz para ordenar llamadas",
          "Internos en la oficina y en casa",
          "Registro y grabación de llamadas",
        ],
      },
      {
        titulo: "Un hotel, una clínica o una escuela",
        icono: "industria",
        incluye: [
          "Internos por habitación o sector",
          "Colas de atención en recepción",
          "Se aprovecha lo que ya funciona",
        ],
      },
    ],
    marcas: ["Panasonic", "Nexo", "Motorola"],
    preguntas: [
      {
        pregunta: "¿Puedo pasar a IP sin tirar mi central?",
        respuesta:
          "En muchos casos sí. Una central híbrida permite usar los teléfonos que ya tenés y sumar internos IP.",
      },
      {
        pregunta: "¿Dan soporte a centrales ya instaladas?",
        respuesta: "Sí. Decinos marca, modelo y qué falla para orientarte.",
      },
      {
        pregunta: "¿Qué necesito para tener telefonía IP?",
        respuesta: "Una red de datos en buen estado y conexión a internet. Si hace falta, también armamos la red.",
      },
      {
        pregunta: "¿Sirve para trabajar desde casa?",
        respuesta: "Sí. Con una central IP, un interno puede estar en otra oficina, en tu casa o en el celular.",
      },
    ],
    relacionadas: ["redes-y-wifi", "empresas-y-comercios", "soporte-tecnico"],
  },
  {
    slug: "redes-y-wifi",
    nombre: "Redes y wifi",
    icono: "redes",
    corta: "Wifi que llega a todos lados y cableado prolijo para que todo lo demás funcione.",
    seo: {
      titulo: "Instalación de redes y wifi en Tucumán | Discar",
      descripcion:
        "Wifi que llega a todos lados, cableado estructurado, access points y switches para casas, edificios y empresas de Tucumán.",
    },
    h1: "Instalación de redes y wifi en Tucumán",
    bajada: "Wifi que llega a todos lados y cableado prolijo, para que todo lo demás funcione.",
    imagen: {
      foto: "rack",
    },
    respuesta: {
      pregunta: "¿Quién instala redes y wifi para empresas en Tucumán?",
      texto:
        "Discar instala redes de datos y wifi en casas, comercios, edificios y empresas de Tucumán. Hacemos cableado, colocamos access points, routers y switches, y dejamos la red lista para cámaras, telefonía IP y control de acceso. Nos encontrás en Córdoba 429, San Miguel de Tucumán.",
    },
    opciones: {
      titulo: "Qué resolvemos",
      lista: [
        {
          titulo: "Zonas sin señal",
          texto: "Medimos dónde se corta y agregamos equipos donde hacen falta.",
        },
        {
          titulo: "Cableado estructurado",
          texto: "Bocas de red ordenadas, identificadas y pensadas para crecer.",
        },
        {
          titulo: "Wifi para empresas",
          texto: "Access points para mucha gente conectada, con red aparte para clientes.",
        },
        {
          titulo: "Wifi para edificios",
          texto: "Señal en palieres, SUM, terraza y seguridad.",
        },
        {
          titulo: "Switches y racks",
          texto: "Todo en un solo lugar, prolijo y fácil de mantener.",
        },
        {
          titulo: "Red para cámaras y teléfonos",
          texto: "La base para que CCTV y telefonía IP no se corten.",
        },
      ],
    },
    ejemplos: [
      {
        titulo: "Una casa",
        icono: "casa",
        incluye: [
          "Medimos dónde se corta la señal",
          "Equipos extra solo donde hacen falta",
          "Una sola red en toda la casa",
        ],
      },
      {
        titulo: "Un comercio",
        icono: "empresa",
        incluye: [
          "Red propia para caja y cámaras",
          "Wifi aparte para los clientes",
          "Cableado prolijo, sin cables a la vista",
        ],
      },
      {
        titulo: "Un edificio o una empresa",
        icono: "edificio",
        incluye: [
          "Bocas de red identificadas en cada puesto",
          "Wifi en todos los pisos",
          "Gabinete ordenado, listo para crecer",
        ],
      },
    ],
    marcas: ["TP-Link", "Nisuta"],
    preguntas: [
      {
        pregunta: "¿Por qué el wifi no llega a todas las habitaciones?",
        respuesta:
          "Suele ser por las paredes, la distancia o la ubicación del router. A veces alcanza con moverlo; otras, hay que sumar un equipo.",
      },
      {
        pregunta: "¿Hacen cableado de red en oficinas?",
        respuesta: "Sí. Relevamos los puestos, pasamos el cable y dejamos cada boca identificada.",
      },
      {
        pregunta: "¿Puedo tener una red para clientes separada?",
        respuesta: "Sí, y es lo recomendable en comercios: tus clientes navegan sin entrar a la red del negocio.",
      },
    ],
    relacionadas: ["centrales-telefonicas", "camaras-de-seguridad", "edificios-y-consorcios"],
  },
  {
    slug: "alarmas",
    nombre: "Alarmas",
    icono: "alarma",
    corta: "Para tu casa o tu negocio, con sensores, sirena y aviso al celular.",
    seo: {
      titulo: "Alarmas para casas y comercios en Tucumán | Discar",
      descripcion:
        "Alarmas inalámbricas y cableadas para casas, comercios y edificios. Las instalamos en Tucumán y te enseñamos a usarlas. Córdoba 429.",
    },
    h1: "Alarmas para casas y comercios en Tucumán",
    bajada: "Sensores en puertas y ventanas, sirena y aviso al celular. Las instalamos y te enseñamos a usarlas.",
    imagen: {
      equipo: "alarma",
    },
    respuesta: {
      pregunta: "¿Quién instala alarmas para casas en Tucumán?",
      texto:
        "Discar vende e instala alarmas inalámbricas y cableadas para casas, comercios y edificios en Tucumán. Vamos a tu domicilio, vemos por dónde se puede entrar, colocamos los sensores y la sirena, y la dejamos andando. Estamos en Córdoba 429, San Miguel de Tucumán, y también damos soporte técnico.",
    },
    opciones: {
      titulo: "Qué lleva una alarma",
      lista: [
        {
          titulo: "Central",
          texto: "Recibe el aviso de cada sensor y dispara la sirena. Lleva batería para seguir andando sin luz.",
        },
        {
          titulo: "Sensor de apertura",
          texto: "Va en puertas y ventanas. Avisa apenas se abren.",
        },
        {
          titulo: "Sensor de movimiento",
          texto: "Cubre un ambiente entero. Hay modelos pensados para casas con mascotas.",
        },
        {
          titulo: "Sirena",
          texto: "Una adentro y otra afuera, para que se escuche en la cuadra.",
        },
        {
          titulo: "Aviso al celular",
          texto: "Por wifi o con un chip, según el modelo.",
        },
        {
          titulo: "Teclado, control o aplicación",
          texto: "Para activarla y desactivarla. Cada persona puede tener su clave.",
        },
      ],
    },
    ejemplos: [
      {
        titulo: "Un departamento",
        icono: "edificio",
        incluye: ["Sensor en la puerta de entrada", "Un sensor de movimiento", "Sirena interior y aviso al celular"],
      },
      {
        titulo: "Una casa con patio",
        icono: "casa",
        incluye: [
          "Sensores en puertas y ventanas",
          "Movimiento en el living y el pasillo",
          "Sirena exterior a la vista",
        ],
      },
      {
        titulo: "Un comercio",
        icono: "empresa",
        incluye: [
          "Sensores en la vidriera, la persiana y el depósito",
          "Una clave por empleado",
          "Cámaras para ver qué la hizo sonar",
        ],
      },
    ],
    marcas: ["Pronext"],
    preguntas: [
      {
        pregunta: "¿Conviene una alarma inalámbrica o una cableada?",
        respuesta:
          "La inalámbrica se instala rápido y casi sin romper: es la más elegida en casas ya terminadas. La cableada no usa pilas en los sensores y conviene en obras, locales grandes o donde ya hay cañería.",
      },
      {
        pregunta: "¿La alarma funciona si se corta la luz?",
        respuesta:
          "Sí, por unas horas, porque la central tiene batería. Si avisa por wifi, el router también se apaga en el corte. Para que igual te llegue el aviso, conviene un modelo con chip.",
      },
      {
        pregunta: "Tengo perro o gato, ¿va a sonar a cada rato?",
        respuesta:
          "No tiene por qué. Hay sensores que no se activan con animales chicos, y también se puede proteger solo con sensores en puertas y ventanas.",
      },
      {
        pregunta: "¿Se puede sumar a las cámaras que ya tengo?",
        respuesta:
          "Se pueden usar juntas: la alarma avisa y las cámaras te muestran qué pasó. Mandanos los modelos y te decimos si además se manejan desde la misma aplicación.",
      },
    ],
    relacionadas: ["camaras-de-seguridad", "videoporteros", "servicio-tecnico-a-domicilio"],
  },
  {
    slug: "servicio-tecnico-a-domicilio",
    nombre: "Servicio a domicilio",
    icono: "domicilio",
    corta: "Vamos a reparar porteros, cámaras, alarmas, centrales y redes.",
    seo: {
      titulo: "Reparación de porteros eléctricos en Tucumán | Discar",
      descripcion:
        "Servicio técnico a domicilio de porteros eléctricos, videoporteros, cámaras, alarmas, centrales y redes en Tucumán. Casas, edificios y empresas.",
    },
    h1: "Reparación de porteros eléctricos y servicio técnico a domicilio",
    bajada: "Lo que está instalado no se puede traer al local. Vamos nosotros, a tu casa, tu edificio o tu empresa.",
    imagen: {
      foto: "reparacion",
    },
    respuesta: {
      pregunta: "¿Quién repara porteros eléctricos a domicilio en Tucumán?",
      texto:
        "Discar repara porteros eléctricos y videoporteros a domicilio en Tucumán, en casas, edificios y empresas. También vamos por cámaras, alarmas, control de acceso, centrales telefónicas y redes. Mandanos por WhatsApp al 381 593-8628 una foto del equipo y contanos qué le pasa, y coordinamos la visita.",
    },
    opciones: {
      titulo: "Qué reparamos en el lugar",
      lista: [
        {
          titulo: "Porteros eléctricos",
          texto: "No suena, no se escucha, hace ruido o no abre la puerta.",
        },
        {
          titulo: "Videoporteros",
          texto: "Sin imagen, imagen oscura o monitor que no prende.",
        },
        {
          titulo: "Cámaras y grabadores",
          texto: "Cámaras caídas, sin grabación o sin acceso desde el celular.",
        },
        {
          titulo: "Alarmas y accesos",
          texto: "Suena sola, no se activa, o hay que dar de alta y de baja personas.",
        },
        {
          titulo: "Centrales telefónicas",
          texto: "Internos sin tono, cambios de programación y ampliaciones.",
        },
        {
          titulo: "Redes y wifi",
          texto: "Zonas sin señal, cortes y cableado desordenado.",
        },
      ],
    },
    textosEjemplos: {
      titulo: "Problemas que resolvemos",
      bajada: "¿Te pasa algo parecido? Contanos cuál es el equipo y desde cuándo falla.",
      boton: "Pedir una visita",
      mensaje: "Hola Discar, necesito una visita técnica en",
      cierre: "Qué pasa:",
    },
    ejemplos: [
      {
        titulo: "Una casa",
        icono: "casa",
        incluye: [
          "El portero dejó de sonar",
          "La cámara del patio se desconecta",
          "La cerradura no abre desde adentro",
        ],
      },
      {
        titulo: "Un edificio",
        icono: "edificio",
        incluye: [
          "Un piso entero sin portero",
          "Frente de calle golpeado o gastado",
          "Teléfonos internos para reemplazar",
        ],
      },
      {
        titulo: "Una empresa",
        icono: "empresa",
        incluye: ["Internos que se mudan de puesto", "Cámaras que dejaron de grabar", "Reloj de asistencia que no lee"],
      },
    ],
    marcas: ["Commax", "Netyer", "Hikvision", "Panasonic"],
    preguntas: [
      {
        pregunta: "¿Cuánto sale la visita?",
        respuesta:
          "Depende del lugar y del trabajo. Escribinos con tu dirección y qué le pasa al equipo, y te pasamos el valor.",
      },
      {
        pregunta: "¿Qué les mando para que vengan preparados?",
        respuesta:
          "Una foto del equipo donde se vea la marca, qué hace y desde cuándo. Si es un edificio, contanos si falla en un departamento o en varios.",
      },
      {
        pregunta: "¿Reparan equipos que no instalaron ustedes?",
        respuesta:
          "Muchas veces sí: depende de la marca y de que se consigan los repuestos. Mandanos el modelo y te decimos si conviene repararlo o cambiarlo.",
      },
      {
        pregunta: "¿Puedo llevar el equipo al local?",
        respuesta:
          "Sí, si es algo portátil, como un teléfono, un handy o un teléfono de portero ya desconectado. Te esperamos en Córdoba 429.",
      },
    ],
    relacionadas: ["porteros-electricos", "camaras-de-seguridad", "soporte-tecnico"],
  },
];
