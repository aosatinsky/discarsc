import { HORARIOS } from "../datos/negocio";
import { $$ } from "./util";

const DIAS = ["el domingo", "el lunes", "el martes", "el miércoles", "el jueves", "el viernes", "el sábado"];
const minutos = (h: string) => Number(h.slice(0, 2)) * 60 + Number(h.slice(3));
const corta = (h: string) => `${Number(h.slice(0, 2))}${h.endsWith("00") ? "" : h.slice(2)}`;

/** Estado del local para una fecha, en hora de Argentina (UTC-3, sin horario de verano). */
export function estado(ahora: Date) {
  const local = new Date(ahora.getTime() - 3 * 36e5);
  const dia = local.getUTCDay();
  const t = local.getUTCHours() * 60 + local.getUTCMinutes();
  const abierto = HORARIOS[dia].find(([a, b]) => t >= minutos(a) && t < minutos(b));
  if (abierto) return { abierto: true, texto: `Abierto hasta las ${corta(abierto[1])}` };
  const luego = HORARIOS[dia].find(([a]) => t < minutos(a));
  if (luego) return { abierto: false, texto: `Cerrado, abre a las ${corta(luego[0])}` };
  for (let i = 1; i <= 7; i++) {
    const d = (dia + i) % 7;
    if (HORARIOS[d].length) {
      const hora = corta(HORARIOS[d][0][0]);
      return {
        abierto: false,
        texto: `Cerrado, abre ${i === 1 && d !== 6 && d !== 1 ? "mañana" : DIAS[d]} a las ${hora}`,
      };
    }
  }
  return { abierto: false, texto: "Cerrado" };
}

export function horario() {
  const carteles = $$("[data-hora]");
  if (!carteles.length) return;
  const pintar = () => {
    const { abierto, texto } = estado(new Date());
    carteles.forEach((c) => {
      c.classList.toggle("d-est--cerrado", !abierto);
      c.textContent = texto;
    });
  };
  pintar();
  setInterval(pintar, 6e4);
}
