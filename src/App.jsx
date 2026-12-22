import { Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/layout/Navbar/Navbar";
import Footer from "./components/layout/Footer/Footer";
import ScrollToHash from "./components/layout/ScrollTo/ScrollToHash";
import ScrollToTop from "./components/layout/ScrollTo/ScrollToTop";
import ModalFiestas from "./components/common/ModalFiestas/ModalFiestas";

import Home from "./services/home/Home";
import Osteopatia from "./services/osteopatia/OsteoPage";
import Estetica from "./services/estetica/EsteticaPage";
import Psicologia from "./services/psicologia/PsicoPage";
import Contactanos from "./services/contactanos/ContactPage";
import Enfermeria from "./services/enfermeria/EnfermeriaPage";
import Gimnasio from "./services/gimnasio/GymPage";
import Kinesionologia from "./services/kinesiologia/KinePage";
import Nutricion from "./services/nutricion/NutricionPage";
import Fonoaudiologia from "./services/fonoaudiologia/FonoPage";
import TerapiaOcupacional from "./services/terapiaocupacional/TeoPage";
import AtenDomiciliaria from "./services/domicilio/DomiPage";
import KineDomi from "./services/domicilio/KineDomi";
import NotFoundPage from "./services/notfound/NotFoundPage";
import DiegoPage from "./services/contactos/DiegoPage";

// IMPORTA TU LANDING
import FacialesPage from "./services/estetica/promos/faciales/FacialesPage";

// Paginas islas (no usan layout)
const islandPaths = ["/faciales", "/diegozuniga"];

function LayoutWrapper({ children }) {
  const location = useLocation();

  const isLanding = islandPaths.includes(location.pathname);

  //Si no son "landing" se muestra el layout
  return (
    <>
      {!isLanding && <Navbar />}
      {children}
      {!isLanding && <Footer />}
      {!isLanding && <ModalFiestas />}
    </>
  );
}

// El enrutador lo agrega quien usa App: main.jsx en el navegador y prerenderizarPagina.jsx
// al compilar.
export default function App() {
  return (
    <>
      <ScrollToTop />
      <ScrollToHash />

      <LayoutWrapper>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/osteopatia" element={<Osteopatia />} />
          <Route path="/kcestetica" element={<Estetica />} />
          <Route path="/psicologia" element={<Psicologia />} />
          <Route path="/contactanos" element={<Contactanos />} />
          <Route path="/enfermeria" element={<Enfermeria />} />
          <Route path="/kinesiologia" element={<Kinesionologia />} />
          <Route path="/gimnasio" element={<Gimnasio />} />
          <Route path="/nutricion" element={<Nutricion />} />
          <Route path="/fonoaudiologia" element={<Fonoaudiologia />} />
          <Route path="/terapia-ocupacional" element={<TerapiaOcupacional />} />
          <Route path="/atencion-domiciliaria" element={<AtenDomiciliaria />} />
          <Route path="/kinesiologia-domiciliaria" element={<KineDomi />} />

          {/* LANDING SEPARADAS */}
          <Route path="/faciales" element={<FacialesPage />} />

          {/* TARJETAS DE CONTACTO */}
          <Route path="/diegozuniga" element={<DiegoPage />} />

          {/* 404 */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </LayoutWrapper>
    </>
  );
}
