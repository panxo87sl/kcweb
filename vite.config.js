import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import pkg from "./package.json";
import { negocio } from "./src/data/seo/negocioData.js";
import { buildClinicaSchema } from "./src/data/seo/clinicaSchema.js";

// Inserta en index.html los datos estructurados de la clínica, así quedan en el HTML
// aunque el buscador no ejecute JavaScript.
function clinicaSchemaPlugin() {
  return {
    name: "clinica-schema",
    transformIndexHtml() {
      return [
        {
          tag: "script",
          attrs: { type: "application/ld+json" },
          children: JSON.stringify(buildClinicaSchema(negocio)),
          injectTo: "head",
        },
      ];
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), clinicaSchemaPlugin()],
  define: {
    "import.meta.env.VITE_APP_VERSION": JSON.stringify(pkg.version),
  },
  build: {
    // La compilación que dibuja las páginas (dist-ssr) no necesita las imágenes de public.
    copyPublicDir: !isSsrBuild,
  },
}));
