import { buscarGrupo } from "../../data/contactanos/cargosData";

export const pesoMaximo = 5 * 1024 * 1024;

const tiposAceptados = ["application/pdf", "image/jpeg", "image/png"];

function revisarArchivo(archivo) {
  if (!tiposAceptados.includes(archivo.type)) {
    return "Solo se aceptan archivos PDF, JPG o PNG";
  }
  return "";
}

function revisarDescripcion(texto) {
  if (!texto.trim()) {
    return "Campo requerido";
  }
  // Los espacios repetidos no cuentan. El script de Google exige el mismo mínimo.
  if (texto.trim().replace(/\s+/g, " ").length < 35) {
    return "Mensaje muy corto, cuéntanos un poco más de ti";
  }
  return "";
}

// Devuelve un mensaje por cada campo con problemas; sin problemas devuelve un objeto vacío.
export function validarPostulacion(form, archivos) {
  const errores = {};
  const grupo = buscarGrupo(form.cargo);
  const telefono = form.telefono.replace(/[\s+()-]/g, "");
  const enlace = form.enlace.trim();

  if (!grupo) {
    errores.cargo = "Selecciona un cargo";
  }
  const soloLetras = /^\p{L}[\p{L}'.-]*(\s+\p{L}[\p{L}'.-]*)*$/u;
  if (!soloLetras.test(form.nombre.trim())) {
    errores.nombre = "Ingresa tu nombre";
  }
  if (!soloLetras.test(form.apellidos.trim())) {
    errores.apellidos = "Ingresa tus apellidos";
  }
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(form.correo.trim())) {
    errores.correo = "Correo inválido";
  }
  if (!/^\d{8,11}$/.test(telefono)) {
    errores.telefono = "Teléfono inválido";
  }
  if (!form.ciudad.trim()) {
    errores.ciudad = "Campo requerido";
  }
  if (revisarDescripcion(form.motivo)) {
    errores.motivo = revisarDescripcion(form.motivo);
  }
  if (revisarDescripcion(form.diferencial)) {
    errores.diferencial = revisarDescripcion(form.diferencial);
  }
  if (enlace && !/^(https?:\/\/)?([\p{L}\p{N}-]+\.)+\p{L}{2,}([/?#]\S*)?$/iu.test(enlace)) {
    errores.enlace = "Ingresa una dirección web válida";
  }
  if (!form.acepta) {
    errores.acepta = "Debes aceptar para enviar";
  }

  if (!archivos.curriculum) {
    errores.curriculum = "Adjunta tu currículum";
  } else if (revisarArchivo(archivos.curriculum)) {
    errores.curriculum = revisarArchivo(archivos.curriculum);
  }

  if (!grupo) {
    return errores;
  }

  if (grupo.registro === "obligatorio" && !form.registro.trim()) {
    errores.registro = "Campo requerido";
  } else if (grupo.registro !== "oculto" && form.registro.trim()) {
    if (!/^\d{1,20}$/.test(form.registro.trim())) {
      errores.registro = "Ingresa solo números";
    }
  }

  if (archivos.certificado) {
    if (revisarArchivo(archivos.certificado)) {
      errores.certificado = revisarArchivo(archivos.certificado);
    }
  } else if (grupo.certificadoObligatorio) {
    errores.certificado = "Adjunta tu certificado de título";
  } else if (!enlace) {
    errores.certificado = "Adjunta un certificado o completa el portafolio";
  }

  let peso = 0;
  Object.values(archivos).forEach((archivo) => {
    if (archivo) {
      peso += archivo.size;
    }
  });
  if (peso > pesoMaximo) {
    errores.archivos = "Los archivos superan los 5 MB en total";
  }

  return errores;
}
