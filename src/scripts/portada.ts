import { $, $$, quieto } from "./util";

/** Los seis rubros del encabezado. Tocar el que está elegido vuelve al mensaje general. */
export function portada() {
  const caja = $(".por");
  if (!caja) return;
  const botones = $$<HTMLButtonElement>(".por__r button", caja);
  const mensajes = $$(".por__m", caja);
  const pila = $(".por__p", caja)!;
  const visuales = $$("[data-f]", caja);

  const mostrar = (n: number) => {
    botones.forEach((b) => b.setAttribute("aria-pressed", String(Number(b.dataset.i) === n)));
    mensajes.forEach((m, i) => {
      m.classList.toggle("si", i === n);
      m.inert = i !== n;
    });
    let propia = false;
    visuales.forEach((v) => {
      const suya = Number(v.dataset.f) === n;
      propia ||= suya;
      v.classList.toggle("si", suya);
      if (v.matches("ul")) v.inert = !suya;
    });
    pila.classList.toggle("si", !propia);
  };

  botones.forEach((b) =>
    b.addEventListener("click", () => {
      mostrar(b.getAttribute("aria-pressed") === "true" ? 0 : Number(b.dataset.i));
      // En el celular el título queda más arriba que los botones: que no cambie fuera de la vista.
      if (caja.getBoundingClientRect().top < -40)
        caja.scrollIntoView({ behavior: quieto.matches ? "auto" : "smooth", block: "start" });
    }),
  );
}
