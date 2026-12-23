import { $, $$, quieto } from "./util";

const APAGADA = "#1a1718";
const PRENDIDA = "#e2f23c";

export function edificio() {
  const cartel = $(".pie");
  const pines = $$(".pin");
  if (!cartel || !pines.length) return;
  pines.forEach((pin) =>
    pin.addEventListener("click", () => {
      pines.forEach((p) => p.setAttribute("aria-pressed", String(p === pin)));
      const { t = "", d = "", l = "/" } = pin.dataset;
      $("b", cartel)!.textContent = t;
      $("p", cartel)!.textContent = d;
      const enlace = $<HTMLAnchorElement>("a", cartel)!;
      enlace.href = l;
      enlace.textContent = `Ver ${t.toLowerCase()}`;
    }),
  );

  // Ventanas que se prenden y se apagan.
  const ventanas = $$<SVGPathElement>("[data-ventana]");
  setInterval(() => {
    if (quieto.matches || document.hidden || scrollY > innerHeight) return;
    const v = ventanas[Math.floor(Math.random() * ventanas.length)];
    v.setAttribute("fill", v.getAttribute("fill") === APAGADA ? PRENDIDA : APAGADA);
  }, 900);
}
