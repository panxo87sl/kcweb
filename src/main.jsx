// import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import { HelmetProvider } from "react-helmet-async";

const container = document.getElementById("root");
const page = (
  // <StrictMode>
  <HelmetProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </HelmetProvider>
  // </StrictMode>
);

// Cada .html publicado trae su página ya escrita y React la reutiliza solo si corresponde
// a la dirección visitada. Con "pnpm dev" o en la página de error la dibuja desde cero.
if (container.dataset.route === window.location.pathname) {
  hydrateRoot(container, page);
} else {
  document.head.querySelectorAll("[data-prerender]").forEach((tag) => tag.remove());
  createRoot(container).render(page);
}
