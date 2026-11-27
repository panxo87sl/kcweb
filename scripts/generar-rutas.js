// Crea un archivo .html por cada ruta de la aplicación, además de 404.html.
// Así Amplify encuentra un archivo para cada página válida y puede responder 404 al resto.
// Se ejecuta con "pnpm build", después de Vite.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import path from "node:path";

const appFile = "src/App.jsx";
const outputFolder = "dist";
const indexFile = path.join(outputFolder, "index.html");

// Obtiene las rutas declaradas en App.jsx, sin contar las que están comentadas.
// La portada ya tiene index.html y la ruta "*" corresponde a la página de error.
function getRoutes() {
  const appCode = readFileSync(appFile, "utf8").replace(/\{\/\*[\s\S]*?\*\/\}/g, "");
  const matches = appCode.matchAll(/<Route\s+path="\/([^"*]+)"/g);
  return Array.from(matches, (match) => match[1]);
}

function createPage(name) {
  const pageFile = path.join(outputFolder, `${name}.html`);
  mkdirSync(path.dirname(pageFile), { recursive: true });
  copyFileSync(indexFile, pageFile);
}

const routes = getRoutes();

// Detiene la compilación si no encuentra rutas, para no publicar un sitio con páginas en 404.
if (routes.length === 0) {
  throw new Error(`No se encontraron rutas en ${appFile}`);
}

routes.forEach(createPage);
createPage("404");

console.log(`${routes.length} páginas y 404.html generadas en ${outputFolder}`);
