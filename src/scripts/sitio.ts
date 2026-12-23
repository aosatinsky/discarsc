import { armador } from "./armador";
import { edificio } from "./edificio";
import { horario } from "./horario";
import { menu } from "./menu";
import { movimiento } from "./movimiento";
import { $ } from "./util";

menu();
edificio();
armador();
horario();
movimiento();

// El cartel "¿Te ayudamos?" aparece un rato y se va.
const flotante = $(".wsp");
setTimeout(() => flotante?.classList.add("di"), 2500);
setTimeout(() => flotante?.classList.remove("di"), 7500);
