// Productos del mostrador con página propia. Van acá solo los rubros que la gente busca por su nombre.
// Cada uno genera su página en /slug/ y su tarjeta de Productos la enlaza (rubros.ts, "pagina").
import type { Solucion } from "./tipos";

export const MOSTRADOR: Solucion[] = [
  {
    slug: "telefonos",
    nombre: "Teléfonos",
    icono: "central",
    corta: "Inalámbricos, de mesa, con teclas grandes y con chip. También repuestos y reparación.",
    seo: {
      titulo: "Teléfonos inalámbricos y fijos en Tucumán | Discar",
      descripcion:
        "Teléfonos inalámbricos, de mesa, con teclas grandes y con chip en San Miguel de Tucumán. Te ayudamos a elegir y también los reparamos. Córdoba 429.",
    },
    h1: "Teléfonos inalámbricos y fijos en Tucumán",
    bajada: "Para la casa, la oficina o el campo. Contanos dónde lo vas a usar y te decimos cuál te sirve.",
    imagen: { equipo: "inalambrico" },
    respuesta: {
      pregunta: "¿Dónde comprar un teléfono inalámbrico o fijo en Tucumán?",
      texto:
        "En Discar, Córdoba 429, San Miguel de Tucumán. Vendemos teléfonos inalámbricos, de mesa, con teclas grandes y con chip para lugares sin línea. También tenemos repuestos y servicio técnico. Escribinos por WhatsApp al 381 593-8628 y te decimos qué hay hoy.",
    },
    opciones: {
      titulo: "Cuál te conviene",
      lista: [
        {
          titulo: "Inalámbrico",
          texto: "Hablás desde cualquier ambiente. La base se conecta a la línea y al enchufe.",
        },
        {
          titulo: "Con más de un teléfono",
          texto: "Una base en la línea y otro aparato en la pieza o arriba, que solo necesita un enchufe.",
        },
        { titulo: "De mesa", texto: "Con cable, simple y siempre en su lugar. Muchos no necesitan enchufe." },
        { titulo: "Con teclas grandes", texto: "Números fáciles de ver y de marcar, para personas mayores." },
        {
          titulo: "Con chip",
          texto: "Parece un fijo, pero usa un chip de celular. Para el campo o donde no hay línea.",
        },
        {
          titulo: "Para la oficina",
          texto: "Si son varios internos, conviene una central telefónica. También la instalamos.",
        },
      ],
    },
    textosEjemplos: {
      titulo: "Según dónde lo uses",
      bajada: "Son ejemplos para orientarte. Contanos tu caso y vemos cuál va.",
      boton: "Consultar",
      mensaje: "Hola Discar, busco un teléfono para",
    },
    ejemplos: [
      {
        titulo: "Una casa",
        icono: "casa",
        incluye: ["Inalámbrico en el living", "Otro aparato en la pieza", "Se conecta a la línea que ya tenés"],
      },
      {
        titulo: "Una persona mayor",
        icono: "central",
        incluye: ["Teclas y números grandes", "Volumen que se pueda subir", "De mesa, para que no se pierda"],
      },
      {
        titulo: "Un campo o una obra",
        icono: "industria",
        incluye: ["Teléfono con chip", "Funciona donde haya señal de celular", "Sin esperar una línea nueva"],
      },
    ],
    marcas: [],
    preguntas: [
      {
        pregunta: "¿Un teléfono inalámbrico funciona si se corta la luz?",
        respuesta:
          "La mayoría no, porque la base necesita corriente. Si querés tener teléfono durante un corte, sumá uno de mesa con cable o conectá la base a una UPS. Si tu línea viene por el módem de internet, el módem también tiene que seguir encendido.",
      },
      {
        pregunta: "¿Sirve si mi línea viene por fibra óptica?",
        respuesta:
          "Casi siempre. El teléfono se enchufa atrás del módem, en la entrada que dice Tel o Phone, y se usa como siempre.",
      },
      {
        pregunta: "Mi inalámbrico se apaga enseguida, ¿tiene arreglo?",
        respuesta:
          "Muchas veces es la batería, que se gasta con los años y se cambia. Traelo a Córdoba 429 con su base y lo revisamos.",
      },
      {
        pregunta: "¿El teléfono con chip sirve con cualquier compañía?",
        respuesta:
          "Depende del modelo y de la señal que haya en el lugar. Decinos dónde lo vas a usar y qué compañía anda mejor ahí.",
      },
    ],
    relacionadas: ["centrales-telefonicas", "radios-y-handies", "soporte-tecnico"],
  },
  {
    slug: "radios-y-handies",
    nombre: "Radios y handies",
    icono: "radio",
    corta: "Para seguridad, obras, eventos y campo. Los vendemos, los programamos y los reparamos.",
    seo: {
      titulo: "Handies y radios en Tucumán: venta y programación | Discar",
      descripcion:
        "Handies y radios para seguridad, obras, eventos y campo en Tucumán. Los vendemos, los programamos y los reparamos. Córdoba 429, San Miguel de Tucumán.",
    },
    h1: "Handies y radios en Tucumán",
    bajada: "Para que tu equipo se hable en el momento, sin marcar ni depender de la señal del celular.",
    imagen: { equipo: "radio" },
    respuesta: {
      pregunta: "¿Dónde comprar y programar handies en Tucumán?",
      texto:
        "En Discar, Córdoba 429, San Miguel de Tucumán. Vendemos handies y radios base para seguridad, obras, eventos, industrias y campo, y los programamos para que salgan hablando entre ellos. También reparamos equipos y tenemos accesorios. Escribinos por WhatsApp al 381 593-8628.",
    },
    opciones: {
      titulo: "Qué equipo va en cada caso",
      lista: [
        { titulo: "Handy", texto: "Portátil, se lleva en el cinturón. Apretás un botón y te escuchan todos." },
        { titulo: "Radio base", texto: "Fija, en la guardia o la oficina. Con antena afuera llega más lejos." },
        { titulo: "UHF", texto: "Suele rendir mejor en la ciudad y adentro de edificios, plantas y depósitos." },
        { titulo: "VHF", texto: "Suele rendir mejor en campo abierto, con pocas paredes en el medio." },
        {
          titulo: "Accesorios",
          texto: "Baterías, antenas, cargadores y auriculares. Decinos qué equipo tenés y lo buscamos.",
        },
        {
          titulo: "Programación",
          texto:
            "Canales iguales en todos los equipos. También sumamos handies a los que ya tenés, si son compatibles.",
        },
      ],
    },
    textosEjemplos: {
      titulo: "Para quién sirven",
      bajada: "Son ejemplos para orientarte. Contanos cuántas personas son y en qué lugar.",
      boton: "Consultar",
      mensaje: "Hola Discar, busco handies para",
    },
    ejemplos: [
      {
        titulo: "Una obra o una planta",
        icono: "industria",
        incluye: ["Un canal por sector", "Equipos resistentes a golpes y polvo", "Una base en la oficina o el portón"],
      },
      {
        titulo: "Seguridad y eventos",
        icono: "empresa",
        incluye: [
          "Auricular para que no lo escuchen los demás",
          "Un canal para coordinar y otro de reserva",
          "Batería para todo el turno",
        ],
      },
      {
        titulo: "El campo",
        icono: "radio",
        incluye: ["VHF para distancias abiertas", "Base con antena alta", "Funciona donde no hay señal de celular"],
      },
    ],
    marcas: [],
    preguntas: [
      {
        pregunta: "¿Cuántos kilómetros alcanza un handy?",
        respuesta:
          "Depende del lugar más que del equipo. Los kilómetros que dice la caja son en condiciones ideales, sin nada en el medio. En la ciudad o adentro de un edificio alcanza mucho menos. Contanos dónde los vas a usar y te decimos qué esperar.",
      },
      {
        pregunta: "¿Puedo sumar un handy a los que ya tengo?",
        respuesta:
          "Sí, si trabajan en la misma banda y se programan con los mismos canales. Traé uno de los tuyos o mandanos una foto de la etiqueta.",
      },
      {
        pregunta: "¿Hace falta un permiso para usarlos?",
        respuesta:
          "Depende de la frecuencia. Las que usan las empresas las autoriza ENACOM, el organismo nacional de comunicaciones. Preguntanos antes de comprar y vemos tu caso.",
      },
      {
        pregunta: "¿Reparan handies?",
        respuesta: "Sí. Traelo al local con su cargador y su batería, y te decimos si conviene repararlo.",
      },
    ],
    relacionadas: ["telefonos", "industrias-e-instituciones", "soporte-tecnico"],
  },
  {
    slug: "iluminacion",
    nombre: "Iluminación",
    icono: "luz",
    corta: "Focos, paneles, apliques, luces de emergencia y solares. También luminarias para obras.",
    seo: {
      titulo: "Iluminación led y solar en Tucumán | Discar",
      descripcion:
        "Focos, paneles y apliques led, luces de emergencia, reflectores solares y luminarias para obras en Tucumán. Te ayudamos a elegir. Córdoba 429.",
    },
    h1: "Iluminación led y solar en Tucumán",
    bajada: "Del foco para la cocina a las luminarias de un loteo. Contanos qué querés iluminar y te decimos qué va.",
    imagen: { equipo: "luz" },
    respuesta: {
      pregunta: "¿Dónde comprar luces led en Tucumán?",
      texto:
        "En Discar, Córdoba 429, San Miguel de Tucumán. Vendemos focos, paneles y apliques led, linternas, luces de emergencia, reflectores y estacas solares, y luminarias para calles, predios y loteos por mayor. Escribinos por WhatsApp al 381 593-8628 y te decimos qué hay hoy.",
    },
    opciones: {
      titulo: "Qué luz va en cada lugar",
      lista: [
        { titulo: "Focos led", texto: "Van en el portalámparas que ya tenés y gastan mucho menos que los de antes." },
        { titulo: "Paneles y apliques", texto: "Luz pareja para cocinas, oficinas, locales y pasillos." },
        {
          titulo: "Reflectores solares",
          texto: "Para patios, entradas y quintas. Se cargan de día y no llevan cable.",
        },
        { titulo: "Estacas solares", texto: "Marcan un camino o un cantero. Se clavan y listo." },
        { titulo: "Luces de emergencia", texto: "Se prenden solas cuando se corta la luz." },
        { titulo: "Luminarias para obras", texto: "Para calles, predios y loteos, por mayor." },
      ],
    },
    textosEjemplos: {
      titulo: "Según lo que quieras iluminar",
      bajada: "Son ejemplos para orientarte. Una foto del lugar ayuda mucho.",
      boton: "Consultar",
      mensaje: "Hola Discar, busco luces para",
    },
    ejemplos: [
      {
        titulo: "Un patio o una entrada",
        icono: "casa",
        incluye: ["Reflector solar donde pega el sol", "Estacas para marcar el camino", "Sin pasar cables ni romper"],
      },
      {
        titulo: "Un local o una oficina",
        icono: "empresa",
        incluye: ["Paneles led para luz pareja", "Luces de emergencia en la salida", "Focos cálidos en la vidriera"],
      },
      {
        titulo: "Un loteo o un predio",
        icono: "industria",
        incluye: ["Luminarias para calle", "Compra por mayor", "Presupuesto según la cantidad"],
      },
    ],
    marcas: [],
    preguntas: [
      {
        pregunta: "¿Luz cálida o luz fría?",
        respuesta:
          "La cálida es más amarilla y descansa: va bien en el living y los dormitorios. La fría es más blanca y ayuda a ver detalles: va bien en la cocina, el taller y la oficina. Si dudás, la neutra queda en el medio.",
      },
      {
        pregunta: "¿Las luces solares funcionan si está nublado?",
        respuesta:
          "Sí, pero cargan menos y duran menos horas. Lo que más importa es dónde ponés el panel: tiene que darle el sol directo varias horas, sin sombra de árboles ni paredes.",
      },
      {
        pregunta: "¿Qué miro para saber cuánto ilumina?",
        respuesta:
          "Los lúmenes, no los watts. Los watts dicen cuánto gasta y los lúmenes, cuánta luz da. Entre dos focos con los mismos lúmenes, el de menos watts es el que menos consume.",
      },
      {
        pregunta: "¿Venden por mayor?",
        respuesta:
          "Sí, luminarias led para calles, predios y loteos. Contanos la cantidad y para qué lugar son, y te pasamos un presupuesto.",
      },
    ],
    relacionadas: ["hogar-inteligente", "ups-y-estabilizadores", "camaras-de-seguridad"],
  },
  {
    slug: "ups-y-estabilizadores",
    nombre: "UPS y estabilizadores",
    icono: "energia",
    corta: "Para cuidar tus aparatos de los cortes, las bajas y los saltos de tensión.",
    seo: {
      titulo: "UPS, estabilizadores y protectores en Tucumán | Discar",
      descripcion:
        "UPS, estabilizadores, protectores de tensión y zapatillas en Tucumán. Te decimos cuál va para la heladera, la compu, el router o las cámaras.",
    },
    h1: "UPS, estabilizadores y protectores de tensión en Tucumán",
    bajada: "Decinos qué aparato querés cuidar y te decimos cuál le va. No todos sirven para lo mismo.",
    imagen: { equipo: "energia" },
    respuesta: {
      pregunta: "¿Dónde comprar una UPS o un estabilizador en Tucumán?",
      texto:
        "En Discar, Córdoba 429, San Miguel de Tucumán. Vendemos UPS, estabilizadores, protectores de tensión, zapatillas y pilas. Para la heladera va un protector de tensión; para la compu, el router y las cámaras, una UPS. Escribinos por WhatsApp al 381 593-8628 con la foto de la etiqueta del aparato.",
    },
    opciones: {
      titulo: "Cuál necesitás",
      lista: [
        {
          titulo: "Protector de tensión",
          texto: "Corta si la tensión sube o baja demasiado. Para la heladera, el freezer y el aire.",
        },
        { titulo: "Estabilizador", texto: "Corrige las variaciones. Se apaga si se corta la luz." },
        { titulo: "UPS", texto: "Tiene batería: te da unos minutos más. Para la compu, la caja y las cámaras." },
        {
          titulo: "UPS para el router",
          texto: "Consume poco, así que rinde mucho. Seguís con internet si tu proveedor también tiene luz.",
        },
        { titulo: "Zapatillas", texto: "Para enchufar varios aparatos chicos. No reemplazan a una UPS." },
        { titulo: "Pilas y linternas", texto: "Para que el corte no te agarre a oscuras." },
      ],
    },
    textosEjemplos: {
      titulo: "Según lo que quieras cuidar",
      bajada: "Son ejemplos para orientarte. Con la foto de la etiqueta te decimos el tamaño.",
      boton: "Consultar",
      mensaje: "Hola Discar, quiero proteger de los cortes de luz",
    },
    ejemplos: [
      {
        titulo: "Una casa",
        icono: "casa",
        incluye: [
          "Protector para la heladera y el aire",
          "UPS chica para el router",
          "Luz de emergencia en el pasillo",
        ],
      },
      {
        titulo: "Un comercio",
        icono: "empresa",
        incluye: [
          "UPS para la caja y el router",
          "La terminal de cobro no se queda sin internet",
          "Protector para las heladeras",
        ],
      },
      {
        titulo: "Un sistema de cámaras",
        icono: "camara",
        incluye: ["UPS para el grabador", "Cámaras y router en la misma UPS", "Sigue grabando durante el corte"],
      },
    ],
    marcas: [],
    preguntas: [
      {
        pregunta: "¿Qué le pongo a la heladera, estabilizador o protector?",
        respuesta:
          "Un protector de tensión que espere unos minutos antes de volver a dar corriente. Al motor le hace mal arrancar enseguida después de un corte.",
      },
      {
        pregunta: "¿Cuánto dura una UPS sin luz?",
        respuesta:
          "Depende de la batería y de lo que enchufes. Con una computadora suelen ser minutos, para guardar y apagar bien. Con un router solo, bastante más.",
      },
      {
        pregunta: "¿Cómo sé qué tamaño necesito?",
        respuesta:
          "Sumá los watts de todo lo que vas a enchufar: están en la etiqueta de cada aparato. Dejá margen y compará con los watts del equipo, no con los VA. Si preferís, mandanos las fotos y lo calculamos.",
      },
      {
        pregunta: "Mi UPS se apaga enseguida, ¿qué puede ser?",
        respuesta:
          "Lo más común es la batería, que pierde capacidad con los años. También puede tener más carga de la que soporta. Contanos marca, modelo y qué tiene enchufado.",
      },
    ],
    relacionadas: ["camaras-de-seguridad", "redes-y-wifi", "iluminacion"],
  },
  {
    slug: "hogar-inteligente",
    nombre: "Hogar inteligente",
    icono: "hogar",
    corta: "Luces, enchufes, cámaras y cerraduras que manejás desde el celular.",
    seo: {
      titulo: "Domótica y hogar inteligente en Tucumán | Discar",
      descripcion:
        "Focos, enchufes, interruptores, cámaras y cerraduras que manejás desde el celular. Te decimos por dónde empezar. Discar, Córdoba 429, Tucumán.",
    },
    h1: "Hogar inteligente y domótica en Tucumán",
    bajada: "Prendé la luz, abrí la puerta y mirá tu casa desde el celular. Podés empezar con un solo equipo.",
    imagen: { foto: "hogar" },
    respuesta: {
      pregunta: "¿Dónde comprar equipos para una casa inteligente en Tucumán?",
      texto:
        "En Discar, Córdoba 429, San Miguel de Tucumán. Vendemos focos, interruptores y enchufes inteligentes, y vendemos e instalamos cámaras, alarmas, videoporteros y cerraduras que manejás desde el celular. No hace falta cambiar todo: se empieza con un equipo y se suma de a poco. Escribinos por WhatsApp al 381 593-8628.",
    },
    opciones: {
      titulo: "Qué podés manejar desde el celular",
      lista: [
        {
          titulo: "Las luces",
          texto: "Focos que cambian de intensidad y de color. Van en el portalámparas que ya tenés.",
          pagina: "iluminacion",
        },
        {
          titulo: "Los interruptores",
          texto: "Prendés las luces desde la aplicación o con horario. Hay con sensor, que prenden cuando llegás.",
        },
        {
          titulo: "Los enchufes",
          texto: "Para la lámpara, el ventilador o la cafetera. Se enchufan y listo, sin obra.",
        },
        {
          titulo: "La puerta",
          texto: "Abrís con huella, clave o celular, según el modelo. Y le das una clave a quien vos quieras.",
          pagina: "cerraduras-inteligentes",
        },
        {
          titulo: "Las cámaras y la alarma",
          texto: "Mirás tu casa desde donde estés y te llega un aviso si pasa algo.",
          pagina: "camaras-de-seguridad",
        },
        {
          titulo: "El portón",
          texto: "Un controlador con chip reconoce tu número: llamás y abre.",
          pagina: "control-de-acceso",
        },
      ],
    },
    textosEjemplos: {
      titulo: "Por dónde empezar",
      bajada: "Elegí una sola cosa que te simplifique el día. Después se suma. Estos son ejemplos para orientarte.",
      boton: "Consultar",
      mensaje: "Hola Discar, quiero armar un hogar inteligente. Me interesa",
      cierre: "Hoy tengo",
    },
    ejemplos: [
      {
        titulo: "Empezar con poco",
        icono: "luz",
        incluye: [
          "Un foco inteligente en el living",
          "Un enchufe para la lámpara o el ventilador",
          "Lo ponés vos, sin obra",
        ],
      },
      {
        titulo: "Que la casa no parezca vacía",
        icono: "casa",
        incluye: [
          "Luces que se prenden a la hora que elegís",
          "Una cámara para mirar desde el celular",
          "Alarma con aviso si alguien entra",
        ],
      },
      {
        titulo: "Entrar sin llaves",
        icono: "cerradura",
        incluye: [
          "Cerradura con huella o clave",
          "Videoportero para ver quién toca",
          "La luz de la entrada con horario",
        ],
      },
    ],
    antes: {
      titulo: "Qué mirar antes de comprar",
      lista: [
        {
          titulo: "Que llegue el wifi",
          texto: "Muchos equipos usan solo la red de 2,4 GHz. Si tu router muestra dos redes, conectalos a esa.",
          pagina: "redes-y-wifi",
        },
        {
          titulo: "El cable neutro",
          texto:
            "Muchos interruptores lo necesitan en la caja de la luz y en las casas viejas puede faltar. Hay modelos que andan sin neutro.",
        },
        {
          titulo: "La llave de la pared",
          texto: "Un foco inteligente tiene que estar con corriente. Si apagás la llave, el celular no lo encuentra.",
        },
        {
          titulo: "Cuánto consume",
          texto: "Cada enchufe tiene un máximo. Una estufa pide mucho más que una lámpara: mirá la etiqueta.",
        },
        {
          titulo: "Que usen la misma aplicación",
          texto: "Así manejás todo junto. Antes de sumar un equipo, decinos cuál usás hoy.",
        },
        {
          titulo: "Quién lo conecta",
          texto:
            "Focos y enchufes los ponés vos. Si el interruptor va a los cables de la pared, dejáselo a un electricista.",
        },
      ],
    },
    marcas: [],
    preguntas: [
      {
        pregunta: "¿Qué es la domótica?",
        respuesta:
          "Es manejar cosas de la casa desde el celular, o dejar que se prendan y se apaguen solas. Una casa inteligente es eso mismo: luces, enchufes, cámaras o cerraduras conectados a una aplicación.",
      },
      {
        pregunta: "¿Cuánto cuesta una casa inteligente?",
        respuesta:
          "Depende de cuántos equipos quieras. No hace falta comprar todo junto: podés arrancar con un foco o un enchufe y seguir cuando quieras. Contanos qué te gustaría manejar y te pasamos el precio de hoy.",
      },
      {
        pregunta: "¿Necesito una aplicación para cada equipo?",
        respuesta:
          "No, si elegís equipos compatibles entre sí. Por ejemplo, muchas marcas funcionan con Smart Life: juntás luces, enchufes, cámaras, cerraduras y alarmas en un solo lugar y compartís el control con tu familia.",
      },
      {
        pregunta: "¿Qué pasa si se corta internet o la luz?",
        respuesta:
          "Sin internet no lo manejás a distancia. Los horarios guardados en el equipo siguen andando; los que dependen de la nube, no. Sin luz se apaga lo que no tiene batería, y cuando vuelve conviene revisar los horarios. Una UPS mantiene encendidos el router y las cámaras por un rato.",
      },
      {
        pregunta: "¿Se puede manejar con la voz?",
        respuesta:
          "Sí, con los equipos que funcionan con Alexa o con el asistente de Google. No son todos, así que decinos cuál tenés en tu casa y buscamos uno compatible.",
      },
      {
        pregunta: "¿Lo instalan ustedes?",
        respuesta:
          "Las cámaras, las alarmas, los videoporteros y las cerraduras, sí. Por los interruptores de luz, consultanos: mandanos una foto de la caja y vemos qué hace falta.",
      },
      {
        pregunta: "¿Puedo manejar el aire acondicionado o las persianas?",
        respuesta:
          "Existen equipos para las dos cosas: uno que imita al control remoto del aire y motores para las persianas. Consultanos por tu caso y te decimos qué se puede hacer.",
      },
    ],
    relacionadas: [
      "cerraduras-inteligentes",
      "camaras-de-seguridad",
      "videoporteros",
      "alarmas",
      "redes-y-wifi",
      "iluminacion",
    ],
  },
];
