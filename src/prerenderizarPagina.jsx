import { prerenderToNodeStream } from "react-dom/static";
import { StaticRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import App from "./App.jsx";

// Convierte en HTML la página que corresponde a una ruta. Solo se usa al compilar
// (scripts/generar-paginas-html.js). Los componentes envuelven a App igual que en main.jsx,
// para que el navegador pueda reutilizar el HTML.
export async function prerenderizarPagina(route) {
  const { prelude } = await prerenderToNodeStream(
    <HelmetProvider>
      <StaticRouter location={route}>
        <App />
      </StaticRouter>
    </HelmetProvider>,
  );

  prelude.setEncoding("utf8");
  let html = "";
  for await (const part of prelude) {
    html += part;
  }
  return html;
}
