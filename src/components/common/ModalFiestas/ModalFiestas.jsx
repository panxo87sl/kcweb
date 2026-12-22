import { useEffect, useRef, useState } from "react";
import { modalFiestas } from "../../../data/modalFiestas/modalFiestas";
import "./ModalFiestas.css";

const DURACION_SALIDA_MS = 400;

// Entrega la fecha y hora actuales de Chile como texto AAAA-MM-DDTHH:mm, para compararla
// con las fechas de la configuración sin depender de la zona horaria del visitante.
function obtenerFechaChile() {
  const partes = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Santiago",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const valor = {};
  partes.forEach((parte) => {
    valor[parte.type] = parte.value;
  });
  return valor.year + "-" + valor.month + "-" + valor.day + "T" + valor.hour + ":" + valor.minute;
}

function estaEnFechas() {
  const ahora = obtenerFechaChile();
  return ahora >= modalFiestas.inicio && ahora < modalFiestas.fin;
}

function yaFueCerrado() {
  try {
    return window.localStorage.getItem("modalFiestas-" + modalFiestas.id) !== null;
  } catch {
    return false;
  }
}

function guardarCerrado() {
  try {
    window.localStorage.setItem("modalFiestas-" + modalFiestas.id, "1");
  } catch {
    // Sin almacenamiento disponible: el saludo volverá a salir en la próxima visita.
  }
}

// CookieYes guarda la decisión del visitante en esta cookie. Mientras no exista, el banner
// de cookies sigue en pantalla.
function hayDecisionDeCookies() {
  return document.cookie.indexOf("cookieyes-consent=") !== -1;
}

export default function ModalFiestas() {
  // oculto: no se dibuja | entrando: dibujado, antes de la animación | abierto | cerrando
  const [estado, setEstado] = useState("oculto");
  const tarjetaRef = useRef(null);
  const botonCerrarRef = useRef(null);
  const botonPrincipalRef = useRef(null);
  const casillaRef = useRef(null);
  const elementoPrevioRef = useRef(null);

  // Decide si corresponde mostrar el saludo. Se hace después de montar, nunca al compilar
  // las páginas, porque depende de la fecha, del almacenamiento y de las cookies del visitante.
  useEffect(() => {
    if (!estaEnFechas() || yaFueCerrado()) {
      return undefined;
    }
    let temporizador = null;

    function programarApertura() {
      temporizador = window.setTimeout(() => {
        elementoPrevioRef.current = document.activeElement;
        setEstado("entrando");
      }, modalFiestas.retrasoMs);
    }

    // Si el banner de cookies sigue visible, se espera a que el visitante decida para que
    // el saludo no quede encima ni le quite el foco.
    function alDecidirCookies() {
      document.removeEventListener("cookieyes_consent_update", alDecidirCookies);
      programarApertura();
    }

    if (hayDecisionDeCookies()) {
      programarApertura();
    } else {
      document.addEventListener("cookieyes_consent_update", alDecidirCookies);
    }

    return () => {
      document.removeEventListener("cookieyes_consent_update", alDecidirCookies);
      if (temporizador !== null) {
        window.clearTimeout(temporizador);
      }
    };
  }, []);

  // Pasa de "entrando" a "abierto" en el siguiente cuadro para que la animación se vea.
  useEffect(() => {
    if (estado !== "entrando") {
      return undefined;
    }
    const cuadro = window.requestAnimationFrame(() => {
      setEstado("abierto");
      if (botonPrincipalRef.current) {
        botonPrincipalRef.current.focus({ preventScroll: true });
      }
    });
    return () => window.cancelAnimationFrame(cuadro);
  }, [estado]);

  // Quita el saludo del DOM cuando termina la animación de salida.
  useEffect(() => {
    if (estado !== "cerrando") {
      return undefined;
    }
    const temporizador = window.setTimeout(() => {
      setEstado("oculto");
      if (elementoPrevioRef.current && elementoPrevioRef.current.focus) {
        elementoPrevioRef.current.focus({ preventScroll: true });
      }
    }, DURACION_SALIDA_MS);
    return () => window.clearTimeout(temporizador);
  }, [estado]);

  // El cierre solo se recuerda si el visitante marcó "No volver a mostrar".
  function cerrar() {
    if (casillaRef.current && casillaRef.current.checked) {
      guardarCerrado();
    }
    setEstado("cerrando");
  }

  // Escape cierra el saludo y Tab mantiene el foco dentro de él mientras está abierto.
  useEffect(() => {
    if (estado !== "abierto") {
      return undefined;
    }
    function alPresionarTecla(evento) {
      if (evento.key === "Escape") {
        cerrar();
        return;
      }
      if (evento.key !== "Tab") {
        return;
      }
      const primero = botonCerrarRef.current;
      const ultimo = casillaRef.current;
      if (evento.shiftKey && document.activeElement === primero) {
        evento.preventDefault();
        ultimo.focus();
        return;
      }
      if (!evento.shiftKey && document.activeElement === ultimo) {
        evento.preventDefault();
        primero.focus();
      }
    }
    document.addEventListener("keydown", alPresionarTecla);
    return () => document.removeEventListener("keydown", alPresionarTecla);
  }, [estado]);

  if (estado === "oculto") {
    return null;
  }

  let clase = "modalFiestas";
  if (estado === "abierto") {
    clase = "modalFiestas modalFiestas--abierto";
  }

  function alPulsarFondo(evento) {
    if (evento.target === evento.currentTarget) {
      cerrar();
    }
  }

  return (
    <div
      className={clase}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalFiestas-titulo"
      onClick={alPulsarFondo}
    >
      <div className="modalFiestas__card" ref={tarjetaRef}>
        <button
          type="button"
          className="modalFiestas__close"
          aria-label="Cerrar saludo"
          ref={botonCerrarRef}
          onClick={cerrar}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        {/* Tres bolitas, una por marca: Centro de Salud (azul), Clínica Estética (rosa) y KCPLUS (naranjo) */}
        <svg className="modalFiestas__art" viewBox="0 0 440 190" aria-hidden="true">
          <path
            d="M-10 40 C 90 64, 170 66, 220 62 S 350 54, 450 36"
            fill="none"
            stroke="#c9a15a"
            strokeWidth="1.4"
          />
          <path
            d="M-10 46 C 100 72, 180 74, 230 70 S 360 60, 450 44"
            fill="none"
            stroke="#c9a15a"
            strokeWidth=".8"
            opacity=".55"
          />
          <g className="modalFiestas__bolita">
            <path d="M120 59v44" stroke="#b8893f" strokeWidth="1.1" />
            <rect x="114" y="101" width="12" height="8" rx="2" fill="#c9a15a" />
            <circle cx="120" cy="127" r="19" fill="#009edb" />
            <image
              href="/modal-fiestas/logo-kc.png"
              x="109"
              y="120.7"
              width="22"
              height="12.6"
            />
          </g>
          <g className="modalFiestas__bolita modalFiestas__bolita--2">
            <path d="M220 58v62" stroke="#b8893f" strokeWidth="1.1" />
            <rect x="213" y="118" width="14" height="9" rx="2" fill="#c9a15a" />
            <circle cx="220" cy="148" r="23" fill="#d98e98" />
            <image
              href="/modal-fiestas/logo-kc.png"
              x="207"
              y="140.6"
              width="26"
              height="14.9"
            />
          </g>
          <g className="modalFiestas__bolita modalFiestas__bolita--3">
            <path d="M320 51v38" stroke="#b8893f" strokeWidth="1.1" />
            <rect x="314" y="87" width="12" height="8" rx="2" fill="#c9a15a" />
            <circle cx="320" cy="113" r="19" fill="#e3650a" />
            <image
              href="/modal-fiestas/logo-kc.png"
              x="309"
              y="106.7"
              width="22"
              height="12.6"
            />
          </g>
          <g fill="#c9a15a">
            <path d="M60 110l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" />
            <path d="M380 120l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6z" />
            <path d="M270 150l1.2 3 3 1.2-3 1.2-1.2 3-1.2-3-3-1.2 3-1.2z" />
            <path d="M170 100l1.2 3 3 1.2-3 1.2-1.2 3-1.2-3-3-1.2 3-1.2z" />
          </g>
        </svg>

        <div className="modalFiestas__body">
          <p className="modalFiestas__over">{modalFiestas.sobreTitulo}</p>
          <h2 className="modalFiestas__title" id="modalFiestas-titulo">
            {modalFiestas.titulo}
          </h2>
          <p className="modalFiestas__text">{modalFiestas.texto}</p>
          <button
            type="button"
            className="modalFiestas__btn"
            ref={botonPrincipalRef}
            onClick={cerrar}
          >
            {modalFiestas.textoBoton}
          </button>
          <label className="modalFiestas__check">
            <input type="checkbox" ref={casillaRef} />
            <span>{modalFiestas.textoCasilla}</span>
          </label>
          <img
            className="modalFiestas__sign"
            src="/modal-fiestas/firma-kineclin.png"
            alt="Kineclin"
            width="120"
            height="24"
          />
        </div>
      </div>
    </div>
  );
}
