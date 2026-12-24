import { EXCEPCIONES, HORARIOS } from "../datos/negocio";
import { $$ } from "./util";

const DIAS = ["el domingo", "el lunes", "el martes", "el miércoles", "el jueves", "el viernes", "el sábado"];
const minutos = (h: string) => Number(h.slice(0, 2)) * 60 + Number(h.slice(3));
const corta = (h: string) => `${Number(h.slice(0, 2))}${h.endsWith("00") ? "" : h.slice(2)}`;

/** Estado del local para una fecha, en hora de Argentina (UTC-3, sin horario de verano). */
export function estado(ahora: Date) {
  const local = new Date(ahora.getTime() - 3 * 36e5);
  const t = local.getUTCHours() * 60 + local.getUTCMinutes();
  const turnos = (i: number) => {
    const d = new Date(local.getTime() + i * 864e5);
    return EXCEPCIONES[d.toISOString().slice(0, 10)] ?? HORARIOS[d.getUTCDay()];
  };
  const abierto = turnos(0).find(([a, b]) => t >= minutos(a) && t < minutos(b));
  if (abierto) {
    const texto = `Abierto hasta las ${corta(abierto[1])}`;
    return { abierto: true, texto, cerca: `${texto}.` };
  }
  const luego = turnos(0).find(([a]) => t < minutos(a));
  if (luego) {
    const hora = corta(luego[0]);
    return { abierto: false, texto: `Cerrado, abre a las ${hora}`, cerca: `Hoy abrimos a las ${hora}.` };
  }
  for (let i = 1; i <= 7; i++) {
    const [primero] = turnos(i);
    if (!primero) continue;
    const d = (local.getUTCDay() + i) % 7;
    const cuando = `${i === 1 && d !== 6 && d !== 1 ? "mañana" : DIAS[d]} a las ${corta(primero[0])}`;
    return { abierto: false, texto: `Cerrado, abre ${cuando}`, cerca: `Abrimos ${cuando}.` };
  }
  return { abierto: false, texto: "Cerrado", cerca: "" };
}

export function horario() {
  const carteles = $$("[data-hora]");
  if (!carteles.length) return;
  const pintar = () => {
    const { abierto, texto, cerca } = estado(new Date());
    carteles.forEach((c) => {
      if (c.dataset.hora === "cerca") return void (c.textContent = cerca);
      c.classList.toggle("d-est--cerrado", !abierto);
      c.textContent = texto;
    });
  };
  pintar();
  setInterval(pintar, 6e4);
}
