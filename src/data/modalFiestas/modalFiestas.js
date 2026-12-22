// Configuración del saludo emergente de fiestas (componente ModalFiestas).
// Para una nueva fecha especial: cambiar `id`, las fechas y los textos. El `id` se usa para
// recordar que el visitante ya cerró el saludo, así que debe cambiar en cada campaña.
// Las fechas van en hora de Chile, formato AAAA-MM-DDTHH:mm. Se muestra desde `inicio`
// y deja de mostrarse a partir de `fin`.
export const modalFiestas = {
  id: "fiestas-2026",
  inicio: "2026-12-22T00:00",
  fin: "2027-01-01T23:59",
  retrasoMs: 2500,
  sobreTitulo: "Centro de Salud · Clínica Estética · KCPLUS",
  titulo: "¡Felices Fiestas!",
  texto:
    "Gracias por confiarnos tu salud, tu bienestar y tu cuidado. Te deseamos una Navidad llena de cariño y un 2027 con mucha salud junto a los tuyos.",
  textoBoton: "Seguir navegando",
  textoCasilla: "No volver a mostrar",
};
