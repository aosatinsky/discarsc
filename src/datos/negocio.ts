// Datos del local. Si algo cambia (teléfono, horario, dirección), se cambia acá
// y se actualiza en todas las páginas, en Google (JSON-LD) y en llms.txt.
export const NEGOCIO = {
  nombre: "Discar",
  razonSocial: "DISCAR S.A.S.",
  /** Cómo figura en Google Maps y en Facebook, para que se entienda que es el mismo local. */
  otrosNombres: ["Discar SC", "DISCAR S.A.S."],
  fundacion: "1996",
  url: "https://discarsc.com.ar",
  descripcion:
    "Empresa de seguridad, comunicación y electrónica de San Miguel de Tucumán, Argentina. Vende, instala y repara a domicilio cámaras, alarmas, porteros, videoporteros, cerraduras inteligentes, control de acceso, centrales telefónicas y redes. En su local también vende teléfonos, radios, cables, ventiladores, iluminación led y solar, pilas y accesorios de computación. Representante de Payway, para que los comercios cobren con tarjeta, en Tucumán, Salta, Jujuy, Catamarca y La Rioja.",
  calle: "Córdoba 429",
  ciudad: "San Miguel de Tucumán",
  provincia: "Tucumán",
  codigoPostal: "T4000",
  lat: -26.827058,
  lng: -65.202734,
  mapa: "https://www.google.com/maps/search/?api=1&query=Discar+SC&query_place_id=ChIJ34Cvd0lcIpQRSeZKBvDNiu8",
  telefono: "381 430-3434",
  telefonoEnlace: "+543814303434",
  whatsapp: "381 593-8628",
  whatsappEnlace: "5493815938628",
  correo: "info@discarsc.com.ar",
  instagram: "https://www.instagram.com/discar.tuc/",
  facebook: "https://www.facebook.com/DiscarSC",
} as const;

/** Provincias donde Discar representa a Payway. El resto de los servicios es en Tucumán. */
export const PROVINCIAS_PAYWAY = ["Tucumán", "Salta", "Jujuy", "Catamarca", "La Rioja"];

/** Turnos por día, de 0 (domingo) a 6 (sábado), en hora de Argentina. */
const SEMANA = [
  ["08:30", "13:00"],
  ["17:00", "20:30"],
];
export const HORARIOS: string[][][] = [[], SEMANA, SEMANA, SEMANA, SEMANA, SEMANA, [["09:00", "13:00"]]];
/** Días con horario distinto (AAAA-MM-DD). Sin turnos es cerrado. Los que ya pasaron se pueden borrar. */
export const EXCEPCIONES: Record<string, string[][]> = {
  "2026-12-24": [["08:30", "14:00"]],
  "2026-12-25": [],
  "2027-01-01": [],
};
export const HORARIO_TEXTO = {
  semana: "Lunes a viernes, 8:30 a 13 y 17 a 20:30",
  sabado: "Sábados, 9 a 13",
};

/** Última revisión de los textos. Cambiala cuando edites contenido. */
export const ACTUALIZADO = "2026-12-24";

/** Lo que se puede elegir en "Armá tu consulta": texto del botón y cómo se escribe en el mensaje. */
export const LUGARES = [
  ["Casa", "mi casa"],
  ["Edificio", "un edificio"],
  ["Comercio", "mi comercio"],
  ["Empresa", "mi empresa"],
  ["Industria o institución", "una industria o institución"],
] as const;
export const NECESIDADES = [
  ["Cámaras", "cámaras"],
  ["Portero", "un portero"],
  ["Videoportero", "un videoportero"],
  ["Control de acceso", "control de acceso"],
  ["Control de asistencia", "control de asistencia"],
  ["Central telefónica", "una central telefónica"],
  ["Redes y wifi", "redes wifi"],
  ["Alarma", "una alarma"],
  ["Cerradura inteligente", "una cerradura inteligente"],
  ["Radios", "radios"],
  ["Payway", "Payway"],
  ["Soporte técnico", "soporte técnico"],
] as const;
