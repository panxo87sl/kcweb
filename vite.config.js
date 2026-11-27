import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import pkg from "./package.json";
import { negocio } from "./src/data/negocioData.js";
import { buildClinicaSchema } from "./src/data/clinicaSchema.js";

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
export default defineConfig({
  plugins: [react(), clinicaSchemaPlugin()],
  define: {
    "import.meta.env.VITE_APP_VERSION": JSON.stringify(pkg.version),
  },
});
