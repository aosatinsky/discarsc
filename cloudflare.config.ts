import type { CloudflareConfig } from "cf/config";

export default {
  worker: {
    name: "discarsc",
    compatibilityDate: "2026-12-17",
    observability: { enabled: true },
    // Sitio 100% estático: Cloudflare sirve los archivos, sin código en el servidor.
    assets: { notFoundHandling: "404-page" },
    // OJO: discarsc.com.ar todavía apunta a la tienda actual. Descomentar esto y
    // desplegar pasa el dominio a esta web. Ver "Pasar el dominio" en README.md.
    // domains: ["discarsc.com.ar"],
  },
} satisfies CloudflareConfig;
