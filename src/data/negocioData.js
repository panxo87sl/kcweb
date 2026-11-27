// Datos del negocio. Alimentan el pie de página y los datos estructurados que lee Google.
// Deben coincidir con la ficha de Google Maps.
export const negocio = {
  name: "KINECLIN Centro de Salud Integral",
  url: "https://www.kineclin.cl",
  image: "https://www.kineclin.cl/iconog.png",
  phone: "+56 55 333 0382",
  phoneLink: "+56553330382",
  email: "contacto@kineclin.cl",
  address: {
    street: "Copiapó 739, Of. 303",
    city: "Antofagasta",
    region: "Antofagasta",
    postalCode: "1271677",
    country: "CL",
  },
  geo: {
    latitude: -23.654006,
    longitude: -70.400489,
  },
  mapUrl: "https://www.google.com/maps?cid=11222803185929844655",
  socials: ["https://www.facebook.com/kineclin", "https://www.instagram.com/kineclin/"],
  // Horario de recepción. Los profesionales atienden según su agenda.
  openingHours: [
    {
      label: "Lunes a viernes",
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "10:00",
      closes: "19:00",
    },
    {
      label: "Sábado",
      days: ["Saturday"],
      opens: "10:00",
      closes: "14:00",
    },
  ],
};
