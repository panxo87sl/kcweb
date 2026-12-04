import { negocio } from "../../../data/seo/negocioData";

// Indica a Google la ruta de la página (Inicio > Servicio). No muestra nada en pantalla.
export default function BreadcrumbData({ name, path }) {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Inicio",
        item: `${negocio.url}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: name,
        item: `${negocio.url}${path}`,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
    />
  );
}
