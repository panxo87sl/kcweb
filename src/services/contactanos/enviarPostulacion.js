import { buscarGrupo } from "../../data/contactanos/cargosData";

// Aplicación web de Apps Script publicada con la cuenta que recibe las postulaciones.
const direccionDelServicio =
  "https://script.google.com/macros/s/AKfycbxd7MjG_eP3jEGMFmmCW6ApeIkVndckC7qIKyDf3yx84hGgEXWP82-jFW6rrotwNI7l/exec";

function leerEnBase64(archivo) {
  return new Promise((resolve, reject) => {
    const lector = new FileReader();
    lector.onload = () => resolve({ base64: lector.result.split(",")[1] });
    lector.onerror = () => reject(lector.error);
    lector.readAsDataURL(archivo);
  });
}

// Devuelve la respuesta del servicio: { ok, mensaje }.
export async function enviarPostulacion(form, archivos) {
  const datos = { ...form, curriculum: await leerEnBase64(archivos.curriculum) };
  // El servicio recibe el nombre completo en un solo dato.
  datos.nombre = `${form.nombre.trim()} ${form.apellidos.trim()}`;
  delete datos.apellidos;
  if (archivos.certificado) {
    datos.certificado = await leerEnBase64(archivos.certificado);
  }
  if (buscarGrupo(form.cargo).registro === "oculto") {
    datos.registro = "";
  }

  // Como texto plano el navegador no hace la consulta previa, que Apps Script no responde.
  const respuesta = await fetch(direccionDelServicio, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(datos),
  });
  return respuesta.json();
}
