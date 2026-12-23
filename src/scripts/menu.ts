import { $, $$ } from "./util";

export function menu() {
  const nav = $("#men");
  const boton = $(".bm");
  if (!nav || !boton) return;
  const cerrar = () => {
    nav.classList.remove("on");
    boton.setAttribute("aria-expanded", "false");
    $$<HTMLDetailsElement>("details", nav).forEach((d) => (d.open = false));
  };
  boton.addEventListener("click", () => boton.setAttribute("aria-expanded", String(nav.classList.toggle("on"))));
  document.addEventListener("click", (e) => {
    const t = e.target as Element;
    if (!t.closest(".cab") || t.closest("#men a")) cerrar();
  });
  document.addEventListener("keydown", (e) => e.key === "Escape" && cerrar());
}
