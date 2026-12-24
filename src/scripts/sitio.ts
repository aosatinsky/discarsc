import { armador } from "./armador";
import { edificio } from "./edificio";
import { horario } from "./horario";
import { menu } from "./menu";
import { movimiento } from "./movimiento";
import { portada } from "./portada";
import { $ } from "./util";

menu();
edificio();
portada();
armador();
horario();
movimiento();

// El cartel "¿Te ayudamos?" aparece un rato y se va. En la portada no: taparía los rubros.
const flotante = $(".por") ? null : $(".wsp");
setTimeout(() => flotante?.classList.add("di"), 2500);
setTimeout(() => flotante?.classList.remove("di"), 7500);
