// Cargos a los que se puede postular y lo que exige cada grupo. Un cargo nuevo se agrega
// aquí y también en el script de Google (copia local en anexos/apps-script/recibirPostulacion.gs),
// que repite las validaciones.
// registro: "obligatorio", "opcional" o "oculto" (número de la Superintendencia de Salud).
export const gruposDeCargos = [
  {
    titulo: "Salud",
    registro: "obligatorio",
    certificadoObligatorio: true,
    cargos: [
      "Kinesiología",
      "Osteopatía y Quiropraxia",
      "Psicología",
      "Nutrición",
      "Fonoaudiología",
      "Terapia Ocupacional",
      "Enfermería",
      "TENS",
      "Médico General",
      "Médico Especialista",
    ],
  },
  {
    titulo: "Bienestar y estética",
    registro: "opcional",
    certificadoObligatorio: true,
    cargos: ["Masoterapia", "Preparador Físico", "Profesionales de Estética"],
  },
  {
    titulo: "Administración e ingeniería",
    registro: "oculto",
    certificadoObligatorio: true,
    cargos: [
      "Ingeniería Civil Industrial",
      "Ingeniería Comercial",
      "Asistente Administrativo/a",
      "Ingeniería Civil Informática",
    ],
  },
  {
    // Estos cargos acreditan su trabajo con el certificado o con el portafolio.
    titulo: "Creativos y colaboraciones",
    registro: "oculto",
    certificadoObligatorio: false,
    cargos: [
      "Diseño Gráfico",
      "Realización Audiovisual (Filmmaker)",
      "Community Manager",
      "Creación de contenido (colaboración o canje)",
    ],
  },
];

export function buscarGrupo(cargo) {
  return gruposDeCargos.find((grupo) => grupo.cargos.includes(cargo));
}
