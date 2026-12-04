// Genera public/sitemap.xml con la fecha del último cambio de cada página.
// Se ejecuta con "pnpm version" y obtiene las fechas del historial de git.
// Las páginas del sitemap se agregan o se quitan en la lista "pages", no en el XML.
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";

const siteUrl = "https://www.kineclin.cl";
const sitemapFile = "public/sitemap.xml";

// "paths" contiene los archivos propios de cada página. Los componentes compartidos
// (menú, pie, ui) quedan fuera para que un cambio en ellos no mueva todas las fechas.
const pages = [
  {
    route: "/",
    changefreq: "weekly",
    priority: "1.0",
    paths: ["src/services/home", "public/home", "public/carrusel"],
  },
  {
    route: "/kinesiologia",
    changefreq: "monthly",
    priority: "0.8",
    paths: ["src/services/kinesiologia", "public/kinesiologia"],
  },
  {
    route: "/kinesiologia-domiciliaria",
    changefreq: "monthly",
    priority: "0.8",
    paths: [
      "src/services/domicilio/KineDomi.jsx",
      "src/services/domicilio/KineDomi.css",
      "public/domiciliario/kinedomi-*",
    ],
  },
  {
    route: "/atencion-domiciliaria",
    changefreq: "monthly",
    priority: "0.8",
    paths: [
      "src/services/domicilio/DomiPage.jsx",
      "src/services/domicilio/DomiPage.css",
      "public/domiciliario",
      ":(exclude)public/domiciliario/kinedomi-*",
    ],
  },
  {
    route: "/osteopatia",
    changefreq: "monthly",
    priority: "0.8",
    paths: ["src/services/osteopatia", "public/osteopatia"],
  },
  {
    route: "/psicologia",
    changefreq: "monthly",
    priority: "0.8",
    paths: ["src/services/psicologia", "public/psicologia"],
  },
  {
    route: "/enfermeria",
    changefreq: "monthly",
    priority: "0.8",
    paths: ["src/services/enfermeria", "public/enfermeria"],
  },
  {
    route: "/gimnasio",
    changefreq: "monthly",
    priority: "0.8",
    paths: ["src/services/gimnasio", "public/gimnasio"],
  },
  {
    route: "/nutricion",
    changefreq: "monthly",
    priority: "0.8",
    paths: ["src/services/nutricion", "public/nutricion"],
  },
  {
    route: "/fonoaudiologia",
    changefreq: "monthly",
    priority: "0.8",
    paths: ["src/services/fonoaudiologia", "public/fonoaudiologia"],
  },
  {
    route: "/terapia-ocupacional",
    changefreq: "monthly",
    priority: "0.8",
    paths: ["src/services/terapiaocupacional", "public/terapiaocupacional"],
  },
  {
    route: "/contactanos",
    changefreq: "yearly",
    priority: "0.6",
    paths: ["src/services/contactanos", "src/data/contactanos"],
  },
];

// Devuelve la fecha (AAAA-MM-DD) del último commit que modifica alguno de los archivos.
function getLastModified(paths) {
  const gitArgs = ["log", "-1", "--format=%cs", "--", ...paths];
  const output = execFileSync("git", gitArgs, { encoding: "utf8" });
  return output.trim();
}

function buildUrlLines(page) {
  const lastModified = getLastModified(page.paths);
  const lines = ["  <url>", `    <loc>${siteUrl}${page.route}</loc>`];

  if (lastModified === "") {
    console.warn(`Sin fecha en git para ${page.route}, se publica sin lastmod`);
  } else {
    lines.push(`    <lastmod>${lastModified}</lastmod>`);
  }

  lines.push(`    <changefreq>${page.changefreq}</changefreq>`);
  lines.push(`    <priority>${page.priority}</priority>`);
  lines.push("  </url>");
  return lines;
}

const sitemapLines = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...pages.flatMap(buildUrlLines),
  "</urlset>",
  "",
];

// Une las líneas con CRLF para respetar el fin de línea del proyecto.
writeFileSync(sitemapFile, sitemapLines.join("\r\n"));
console.log(`${sitemapFile} generado con ${pages.length} páginas`);
