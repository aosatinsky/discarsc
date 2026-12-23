import { $, $$ } from "./util";

/** Arma el mensaje de WhatsApp con lo que la persona va eligiendo. */
export function armador() {
  $$<HTMLFormElement>("[data-arm]").forEach((form) => {
    const boton = $<HTMLAnchorElement>("a.d-boton", form)!;
    const vista = $(".msj", form)!;
    const base = boton.href;
    const actualizar = () => {
      const datos = new FormData(form);
      const cosas = datos.getAll("necesita").map(String);
      const ultima = cosas.pop() ?? "asesoramiento";
      const pedido = cosas.length ? `${cosas.join(", ")} y ${ultima}` : ultima;
      const mensaje = `Hola Discar, necesito ${pedido} para ${datos.get("lugar")}.`;
      vista.textContent = mensaje;
      boton.href = `${base}?text=${encodeURIComponent(mensaje)}`;
    };
    form.addEventListener("change", actualizar);
    form.addEventListener("submit", (e) => e.preventDefault());
    actualizar();
  });
}
