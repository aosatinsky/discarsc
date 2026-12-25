// Se publica aparte de la web: cd medicion && npx cf deploy
// La clave del panel (CLAVE_HASH) es un secreto de Cloudflare: no va en el repo.
import { bindings, type CloudflareConfig } from "cf/config";

export default {
  worker: {
    name: "discarsc-medicion",
    compatibilityDate: "2026-12-17",
    entrypoint: "./servidor.ts",
    env: {
      DB: bindings.d1({ id: "a5b22d90-e66a-4202-b65d-81366e2e3af7", name: "discarsc-medicion" }),
      CLAVE_HASH: bindings.secret(),
    },
  },
} satisfies CloudflareConfig;
