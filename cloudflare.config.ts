import type { CloudflareConfig } from "cf/config";

export default {
  worker: {
    name: "discarsc",
    compatibilityDate: "2026-12-17",
    observability: { enabled: true },
    // Sitio 100% estático: Cloudflare sirve los archivos, sin código en el servidor.
    assets: { notFoundHandling: "404-page" },
    // www.discarsc.com.ar redirige acá con una regla de la zona (301).
    domains: ["discarsc.com.ar"],
  },
} satisfies CloudflareConfig;
