import { $, $$, limitar, quieto } from "./util";

// Parallax, recorrido y apariciones. Todo se dibuja una sola vez por cuadro
// y se apaga si la persona pidió menos movimiento en su dispositivo.

interface Capa {
  el: HTMLElement;
  centro: number;
  alto: number;
  velocidad: number;
  mouse: number;
  /** Dentro de un marco: el desplazamiento no puede dejar ver el borde de la foto. */
  enmarcada: boolean;
}

const suave = (t: number) => t * t * (3 - 2 * t);
const ANGOSTA = 860;

export function movimiento() {
  const cabecera = $(".cab")!;
  const cinta = $(".cinta div");
  const recorrido = $(".rec");
  const escenas = $$(".capa").map((el) => ({
    el,
    imagen: $(".eq img", el)!,
    ondas: $<SVGElement>(".ondas", el)!,
    texto: $(".txt", el)!,
  }));
  const guia = $$(".guia i");
  const hilo = $(".hilo");
  const hitos = $$(".hito");
  let capas: Capa[] = [];
  let mouseX = 0;
  let mouseY = 0;
  let pendiente = false;

  function pintarCapas(y: number, alto: number, fuerza: number) {
    for (const c of capas) {
      const distancia = c.centro - y - alto / 2;
      if (Math.abs(distancia) > alto * 1.3 + c.alto) continue;
      let dx = 0;
      let dy = distancia * c.velocidad * fuerza;
      if (c.mouse) {
        dx = mouseX * c.mouse;
        dy += mouseY * c.mouse * 0.6;
      }
      if (c.enmarcada) dy = limitar(dy, -c.alto * 0.115, c.alto * 0.115);
      const giro = c.mouse ? ` rotate(${(distancia * 0.012 * Math.sign(c.mouse)).toFixed(2)}deg)` : "";
      c.el.style.transform = `translate3d(${dx.toFixed(1)}px,${dy.toFixed(1)}px,0)${giro}`;
    }
  }

  function pintarRecorrido(ancho: number, alto: number) {
    if (!recorrido?.classList.contains("on")) return;
    const angosta = ancho < ANGOSTA;
    const caja = recorrido.getBoundingClientRect();
    const total = escenas.length;
    const avance = limitar(-caja.top / (caja.height - alto), 0, 1) * (total - 0.55);
    const origen = angosta ? "50% 74%" : "73% 50%";
    let activa = 0;
    escenas.forEach(({ el, imagen, ondas, texto }, i) => {
      const entrada = i ? limitar((avance - (i - 0.62)) / 0.5, 0, 1) : 1;
      const tapada = i < total - 1 && avance > i + 0.9;
      if (entrada > 0.5) activa = i;
      el.style.visibility = entrada <= 0 || tapada ? "hidden" : "visible";
      el.style.clipPath = entrada >= 1 ? "none" : `circle(${(suave(entrada) * 130).toFixed(2)}% at ${origen})`;
      if (entrada <= 0 || tapada) return;
      const q = limitar(avance - i, -0.62, 0.95);
      const salida = Math.max(0, q);
      const e = suave(entrada);
      const sube = angosta ? Math.max(0, -q) * 7 : -q * 7;
      // El material oficial de otras marcas (data-quieta) no se gira ni se deforma.
      if (!("quieta" in imagen.dataset))
        imagen.style.transform = `translate3d(0,${sube.toFixed(2)}vh,0) rotate(${(q * 13).toFixed(2)}deg) scale(${(0.8 + e * 0.2 + salida * 0.07).toFixed(3)})`;
      ondas.style.transform = `translate(-50%,-50%) scale(${(0.55 + e * 0.45 + salida * 0.28).toFixed(3)}) rotate(${(q * 10).toFixed(2)}deg)`;
      texto.style.transform = `translate3d(0,${((1 - e) * 54 - salida * (angosta ? 8 : 34)).toFixed(1)}px,0)`;
    });
    escenas.forEach(({ el }, i) => (el.inert = i !== activa));
    guia.forEach((g, i) => g.classList.toggle("si", i <= activa));
  }

  /** El cable de "Quiénes somos" llega hasta un poco más abajo de la mitad de la pantalla. */
  function pintarHilo(alto: number) {
    if (!hilo) return;
    const caja = hilo.getBoundingClientRect();
    hilo.style.setProperty("--h", limitar((alto * 0.62 - caja.top) / caja.height, 0, 1).toFixed(4));
    hitos.forEach((h) => {
      const r = h.getBoundingClientRect();
      h.classList.toggle("si", r.top + r.height * 0.42 < alto * 0.62);
    });
  }

  function pintar() {
    pendiente = false;
    const y = scrollY;
    const alto = innerHeight;
    const ancho = innerWidth;
    cabecera.style.setProperty("--p", String(limitar(y / Math.max(1, document.body.scrollHeight - alto), 0, 1)));
    if (quieto.matches) return;
    pintarCapas(y, alto, ancho < ANGOSTA ? 0.6 : 1);
    if (cinta) cinta.style.transform = `translate3d(${-((y * 0.55) % (cinta.scrollWidth / 2)).toFixed(1)}px,0,0)`;
    pintarRecorrido(ancho, alto);
    pintarHilo(alto);
  }

  const pedir = () => {
    if (pendiente) return;
    pendiente = true;
    requestAnimationFrame(pintar);
  };

  const observador = new IntersectionObserver(
    (entradas) =>
      entradas.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add(e.target.matches(".d-ventana,.treinta") ? "vivo" : "ya");
        observador.unobserve(e.target);
      }),
    { rootMargin: "0px 0px -8% 0px" },
  );

  function prepararApariciones() {
    $$(
      ".g3>*,.g4>*,.tipos>li,.pasos>li,.para>a,.d-resp,.s h2,.arm,.pay>div,.cartel,.hito__tx,.marcario>li,.trato>li,.plano>li,.datos>div",
    ).forEach((el) => {
      if (el.classList.contains("ya") || el.classList.contains("sube") || el.closest(".rec")) return;
      if (el.getBoundingClientRect().top < innerHeight * 0.95) return el.classList.add("ya");
      el.classList.add("sube");
      el.style.setProperty("--d", `${Math.min(5, [...el.parentElement!.children].indexOf(el)) * 0.07}s`);
      observador.observe(el);
    });
    $$(".treinta:not(.vivo)").forEach((el) => {
      el.classList.add("espera");
      observador.observe(el);
    });
    $$(".d-ventana:not(.vivo)").forEach((el) => observador.observe(el));
  }

  function medir() {
    recorrido?.classList.toggle("on", !quieto.matches && innerHeight > 480);
    const marcadas = $$("[data-px]");
    marcadas.forEach((el) => (el.style.transform = ""));
    capas = marcadas
      .filter((el) => el.getClientRects().length)
      .map((el) => {
        const r = el.getBoundingClientRect();
        return {
          el,
          centro: r.top + scrollY + r.height / 2,
          alto: r.height,
          velocidad: Number(el.dataset.px),
          mouse: Number(el.dataset.mx ?? 0),
          enmarcada: !!el.closest(".foto,.banda"),
        };
      });
    if (!quieto.matches) prepararApariciones();
    pintar();
  }

  addEventListener("scroll", pedir, { passive: true });
  addEventListener("resize", medir);
  addEventListener("load", medir);
  quieto.addEventListener("change", medir);
  if (matchMedia("(pointer: fine)").matches)
    addEventListener(
      "pointermove",
      (e) => {
        mouseX = e.clientX / innerWidth - 0.5;
        mouseY = e.clientY / innerHeight - 0.5;
        if (scrollY < innerHeight) pedir();
      },
      { passive: true },
    );
  medir();
}
