// Arma la ficha de la clínica en formato schema.org a partir de los datos del negocio.
export function buildClinicaSchema(negocio) {
  const openingHoursSpecification = negocio.openingHours.map((hours) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: hours.days,
    opens: hours.opens,
    closes: hours.closes,
  }));

  return {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    "@id": `${negocio.url}/#clinica`,
    name: negocio.name,
    url: `${negocio.url}/`,
    image: negocio.image,
    logo: negocio.image,
    telephone: negocio.phoneLink,
    email: negocio.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: negocio.address.street,
      addressLocality: negocio.address.city,
      addressRegion: negocio.address.region,
      postalCode: negocio.address.postalCode,
      addressCountry: negocio.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: negocio.geo.latitude,
      longitude: negocio.geo.longitude,
    },
    hasMap: negocio.mapUrl,
    openingHoursSpecification: openingHoursSpecification,
    sameAs: negocio.socials,
  };
}
