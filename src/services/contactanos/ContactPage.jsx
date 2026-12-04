import { useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import BreadcrumbData from "../../components/common/BreadcrumbData/BreadcrumbData";
import { buscarGrupo, gruposDeCargos } from "../../data/contactanos/cargosData";
import { enviarPostulacion } from "./enviarPostulacion";
import { validarPostulacion } from "./validarPostulacion";
import "./ContactPage.css";

const formVacio = {
  cargo: "",
  nombre: "",
  apellidos: "",
  correo: "",
  telefono: "",
  ciudad: "",
  registro: "",
  enlace: "",
  motivo: "",
  diferencial: "",
  acepta: false,
  sitioWeb: "",
};

const archivosVacios = { curriculum: null, certificado: null };

function Campo({ id, etiqueta, ayuda, error, children }) {
  let textoAyuda = null;
  if (ayuda) {
    textoAyuda = <small className="contactField__ayuda">{ayuda}</small>;
  }
  let textoError = null;
  if (error) {
    textoError = <span>{error}</span>;
  }

  return (
    <div className="contactField">
      <label htmlFor={id}>{etiqueta}</label>
      {children}
      {textoAyuda}
      {textoError}
    </div>
  );
}

export default function ContactPage() {
  const [form, setForm] = useState(formVacio);
  const [archivos, setArchivos] = useState(archivosVacios);
  const [errores, setErrores] = useState({});
  const [enviando, setEnviando] = useState(false);
  const [resultado, setResultado] = useState(null);
  const formRef = useRef(null);
  const grupo = buscarGrupo(form.cargo);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    let valor = value;
    if (type === "checkbox") {
      valor = checked;
    }
    setForm({ ...form, [name]: valor });
    // Sin cargo desaparece la casilla del certificado, así que su archivo se descarta.
    if (name === "cargo" && valor === "") {
      setArchivos({ ...archivos, certificado: null });
    }
  };

  const handleFile = (e) => {
    const { name, files } = e.target;
    setArchivos({ ...archivos, [name]: files[0] || null });
  };

  const limpiar = () => {
    formRef.current.reset();
    setForm(formVacio);
    setArchivos(archivosVacios);
    setErrores({});
  };

  const handleReset = () => {
    limpiar();
    setResultado(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setResultado(null);

    const nuevosErrores = validarPostulacion(form, archivos);
    setErrores(nuevosErrores);
    if (Object.keys(nuevosErrores).length > 0) {
      setResultado({ ok: false, mensaje: "Revisa los campos marcados en rojo." });
      return;
    }

    setEnviando(true);
    try {
      const respuesta = await enviarPostulacion(form, archivos);
      if (respuesta.ok) {
        limpiar();
      }
      setResultado(respuesta);
    } catch {
      setResultado({
        ok: false,
        mensaje: "No fue posible enviar. Revisa tu conexión e intenta nuevamente.",
      });
    }
    setEnviando(false);
  };

  // Estos campos dependen del cargo elegido.
  let campoRegistro = null;
  let campoCertificado = null;
  let etiquetaEnlace = "Redes profesionales (opcional)";
  let ayudaEnlace = "LinkedIn, Instagram u otra";

  if (grupo) {
    let etiquetaCertificado = "Certificado de título";
    if (!grupo.certificadoObligatorio) {
      etiquetaCertificado = "Certificado de título o de estudios";
      etiquetaEnlace = "Portafolio o redes";
      ayudaEnlace = "Completa este campo o adjunta un certificado: al menos uno de los dos";
    }

    campoCertificado = (
      <Campo
        id="certificado"
        etiqueta={etiquetaCertificado}
        ayuda="PDF, JPG o PNG"
        error={errores.certificado}
      >
        <input
          id="certificado"
          type="file"
          name="certificado"
          accept=".pdf,.jpg,.jpeg,.png"
          onChange={handleFile}
        />
      </Campo>
    );

    if (grupo.registro !== "oculto") {
      let etiquetaRegistro = "N.º de registro en la Superintendencia de Salud";
      if (grupo.registro === "opcional") {
        etiquetaRegistro = `${etiquetaRegistro} (opcional)`;
      }
      // El enlace se abre en otra pestaña para no perder lo escrito en el formulario.
      const ayudaRegistro = (
        <>
          Registro Nacional de Prestadores Individuales de Salud.{" "}
          <a href="https://rnpi.superdesalud.gob.cl/" target="_blank" rel="noreferrer">
            Buscar mi número
          </a>
        </>
      );
      campoRegistro = (
        <Campo
          id="registro"
          etiqueta={etiquetaRegistro}
          ayuda={ayudaRegistro}
          error={errores.registro}
        >
          <input
            id="registro"
            type="text"
            inputMode="numeric"
            name="registro"
            maxLength={20}
            value={form.registro}
            onChange={handleChange}
          />
        </Campo>
      );
    }
  }

  let textoBoton = "Enviar solicitud";
  if (enviando) {
    textoBoton = "Enviando...";
  }

  let aviso = null;
  if (resultado) {
    let claseAviso = "contactStatus contactStatus--error";
    let mensaje = resultado.mensaje;
    if (resultado.ok) {
      claseAviso = "contactStatus contactStatus--ok";
      mensaje = "Recibimos tu postulación. Si tu perfil avanza, te contactaremos.";
    }
    aviso = <p className={claseAviso}>{mensaje}</p>;
  }

  let errorArchivos = null;
  if (errores.archivos) {
    errorArchivos = <p className="contactStatus contactStatus--error">{errores.archivos}</p>;
  }

  let errorAcepta = null;
  if (errores.acepta) {
    errorAcepta = <span>{errores.acepta}</span>;
  }

  return (
    <>
      <Helmet>
        <title>Trabaja con Nosotros | KINECLIN Centro de Salud</title>
        <meta
          name="description"
          content="Postula para trabajar en KINECLIN Centro de Salud en Antofagasta: kinesiología, enfermería, psicología, nutrición y más especialidades."
        />
        <link rel="canonical" href="https://www.kineclin.cl/contactanos" />
      </Helmet>
      <BreadcrumbData name="Trabaja con nosotros" path="/contactanos" />

      <main className="contactPage">
        <section className="contactSection">
          <div className="contactContainer">
            <h1 className="contactTitle">Trabaja con nosotros</h1>

            <form className="contactForm" ref={formRef} onSubmit={handleSubmit} noValidate>
              {/* En escritorio son dos columnas; en el celular quedan una bajo la otra. */}
              <div className="contactColumn">
                <Campo
                  id="cargo"
                  etiqueta="Cargo de interés"
                  ayuda="Un cargo por solicitud"
                  error={errores.cargo}
                >
                  <select id="cargo" name="cargo" value={form.cargo} onChange={handleChange}>
                    <option value="">Seleccionar</option>
                    {gruposDeCargos.map((grupoDeCargos) => (
                      <optgroup key={grupoDeCargos.titulo} label={grupoDeCargos.titulo}>
                        {grupoDeCargos.cargos.map((cargo) => (
                          <option key={cargo}>{cargo}</option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                </Campo>

                <div className="contactRow">
                  <Campo id="nombre" etiqueta="Nombre" error={errores.nombre}>
                    <input
                      id="nombre"
                      type="text"
                      name="nombre"
                      autoComplete="given-name"
                      maxLength={49}
                      value={form.nombre}
                      onChange={handleChange}
                    />
                  </Campo>

                  <Campo id="apellidos" etiqueta="Apellidos" error={errores.apellidos}>
                    <input
                      id="apellidos"
                      type="text"
                      name="apellidos"
                      autoComplete="family-name"
                      maxLength={49}
                      value={form.apellidos}
                      onChange={handleChange}
                    />
                  </Campo>
                </div>

                <div className="contactRow">
                  <Campo id="correo" etiqueta="Correo" error={errores.correo}>
                    <input
                      id="correo"
                      type="email"
                      name="correo"
                      autoComplete="email"
                      maxLength={120}
                      value={form.correo}
                      onChange={handleChange}
                    />
                  </Campo>

                  <Campo id="telefono" etiqueta="Teléfono" error={errores.telefono}>
                    <input
                      id="telefono"
                      type="tel"
                      name="telefono"
                      autoComplete="tel"
                      maxLength={20}
                      value={form.telefono}
                      onChange={handleChange}
                    />
                  </Campo>
                </div>

                <div className="contactRow">
                  <Campo id="ciudad" etiqueta="Ciudad de residencia" error={errores.ciudad}>
                    <input
                      id="ciudad"
                      type="text"
                      name="ciudad"
                      autoComplete="address-level2"
                      maxLength={80}
                      value={form.ciudad}
                      onChange={handleChange}
                    />
                  </Campo>
                </div>

                {campoRegistro}
              </div>

              <div className="contactColumn">
                <Campo
                  id="motivo"
                  etiqueta="¿Por qué quieres trabajar con nosotros?"
                  error={errores.motivo}
                >
                  <textarea
                    id="motivo"
                    name="motivo"
                    rows="4"
                    maxLength={2000}
                    value={form.motivo}
                    onChange={handleChange}
                  />
                </Campo>

                <Campo
                  id="diferencial"
                  etiqueta="¿Qué factor diferencial aportarías a KINECLIN?"
                  error={errores.diferencial}
                >
                  <textarea
                    id="diferencial"
                    name="diferencial"
                    rows="4"
                    maxLength={2000}
                    value={form.diferencial}
                    onChange={handleChange}
                  />
                </Campo>

                <Campo
                  id="enlace"
                  etiqueta={etiquetaEnlace}
                  ayuda={ayudaEnlace}
                  error={errores.enlace}
                >
                  <input
                    id="enlace"
                    type="url"
                    name="enlace"
                    maxLength={300}
                    value={form.enlace}
                    onChange={handleChange}
                  />
                </Campo>

                <div className="contactRow contactRow--archivos">
                  <Campo
                    id="curriculum"
                    etiqueta="Currículum"
                    ayuda="PDF, JPG o PNG. Máximo 5 MB sumando todos los archivos"
                    error={errores.curriculum}
                  >
                    <input
                      id="curriculum"
                      type="file"
                      name="curriculum"
                      accept=".pdf,.jpg,.jpeg,.png"
                      onChange={handleFile}
                    />
                  </Campo>

                  {campoCertificado}
                </div>
                {errorArchivos}
              </div>

              {/* Campo trampa: una persona no lo ve; si llega lleno, lo envió un robot. */}
              <input
                className="contactTrap"
                type="text"
                name="sitioWeb"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={form.sitioWeb}
                onChange={handleChange}
              />

              <div className="contactField">
                <label className="contactConsent">
                  <input
                    type="checkbox"
                    name="acepta"
                    checked={form.acepta}
                    onChange={handleChange}
                  />
                  {/* El script de Google copia este mismo texto en el correo. */}
                  Acepto que KINECLIN guarde mis antecedentes y me considere para este y futuros
                  procesos de selección. Puedo solicitar su eliminación escribiendo a
                  contacto@kineclin.cl.
                </label>
                {errorAcepta}
              </div>

              <div aria-live="polite">{aviso}</div>

              <div className="contactActions">
                <button type="submit" className="btnPrimary" disabled={enviando}>
                  {textoBoton}
                </button>

                <button
                  type="button"
                  className="btnSecondary"
                  onClick={handleReset}
                  disabled={enviando}
                >
                  Limpiar formulario
                </button>
              </div>
            </form>
          </div>
        </section>
      </main>
    </>
  );
}
