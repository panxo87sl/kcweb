// Escribe el .html de cada página con su contenido y sus etiquetas, además de 404.html.
// Así los buscadores y las redes sociales leen cada página sin ejecutar JavaScript, y
// Amplify responde 404 a lo que no tiene archivo.
// Se ejecuta con "pnpm build", después de las dos compilaciones de Vite.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import process from "node:process";
import { pathToFileURL } from "node:url";
import { negocio } from "../src/data/seo/negocioData.js";

const appFile = "src/App.jsx";
const outputFolder = "dist";
const templateFile = path.join(outputFolder, "index.html");
const prerenderFile = "dist-ssr/prerenderizarPagina.js";
const emptyRoot = '<div id="root"></div>';
const imagePreload = '<link rel="preload" as="image"';

// React entrega primero las etiquetas del <head> y después el contenido de la página.
const leadingTagsPattern = /^(?:<link [^>]*>|<meta [^>]*>|<title>[^<]*<\/title>)+/;
const tagPattern = /<link [^>]*>|<meta [^>]*>|<title>[^<]*<\/title>/g;
const titlePattern = /<title>([^<]*)<\/title>/;
const descriptionPattern = /<meta name="description" content="([^"]*)"/;

// Obtiene las rutas declaradas en App.jsx, sin contar las que están comentadas.
// La ruta "*" corresponde a la página de error y se genera aparte.
function getRoutes() {
  const appCode = readFileSync(appFile, "utf8").replace(/\{\/\*[\s\S]*?\*\/\}/g, "");
  const matches = appCode.matchAll(/<Route\s+path="(\/[^"*]*)"/g);
  return Array.from(matches, (match) => match[1]);
}

// Separa las etiquetas del <head> del contenido que va dentro de #root.
// Descarta las precargas que React agrega por cada imagen, porque compiten con la carga
// de lo que el visitante ve primero.
function splitPage(html) {
  const leadingTags = html.match(leadingTagsPattern);

  if (leadingTags === null) {
    return { headTags: [], content: html };
  }

  const tags = leadingTags[0].match(tagPattern);
  const headTags = tags.filter((tag) => !tag.startsWith(imagePreload));
  return { headTags, content: html.slice(leadingTags[0].length) };
}

function findValue(headTags, pattern) {
  const match = headTags.join("").match(pattern);

  if (match === null) {
    return "";
  }
  return match[1];
}

// Cambia el texto de una etiqueta para compartir (Open Graph o Twitter) de la plantilla.
function setMetaContent(html, attribute, value) {
  const pattern = new RegExp(`(<meta\\s+${attribute}\\s+content=")[^"]*(")`);

  if (!pattern.test(html)) {
    throw new Error(`Falta <meta ${attribute}> en index.html`);
  }
  return html.replace(pattern, (match, start, end) => `${start}${value}${end}`);
}

// Las páginas sin título o sin descripción conservan los de la plantilla.
function applyHeadTags(template, headTags) {
  const title = findValue(headTags, titlePattern);
  const description = findValue(headTags, descriptionPattern);
  let page = template;

  if (title !== "") {
    page = page.replace(titlePattern, "");
    page = setMetaContent(page, 'property="og:title"', title);
    page = setMetaContent(page, 'name="twitter:title"', title);
  }

  if (description !== "") {
    page = setMetaContent(page, 'property="og:description"', description);
    page = setMetaContent(page, 'name="twitter:description"', description);
  }

  return page.replace("</head>", () => `${headTags.join("\n")}\n  </head>`);
}

function writePage(fileName, html) {
  const pageFile = path.join(outputFolder, fileName);
  mkdirSync(path.dirname(pageFile), { recursive: true });
  writeFileSync(pageFile, html);
}

function getFileName(route) {
  if (route === "/") {
    return "index.html";
  }
  return `${route.slice(1)}.html`;
}

// "data-route" indica a main.jsx a qué dirección corresponde el contenido escrito.
function buildPage(template, route, html) {
  const { headTags, content } = splitPage(html);
  let page = applyHeadTags(template, headTags);
  page = setMetaContent(page, 'property="og:url"', `${negocio.url}${route}`);
  return page.replace(emptyRoot, () => `<div id="root" data-route="${route}">${content}</div>`);
}

// La página de error responde a cualquier dirección, así que el navegador la dibuja de
// nuevo. Sus etiquetas quedan marcadas con "data-prerender" para que main.jsx las retire.
function buildErrorPage(template, html) {
  const { headTags, content } = splitPage(html);
  const markedTags = headTags.map((tag) => tag.replace(/^<(\w+)/, "<$1 data-prerender"));
  const title = findValue(headTags, titlePattern);
  let page = template.replace(titlePattern, "");
  page = setMetaContent(page, 'property="og:title"', title);
  page = setMetaContent(page, 'name="twitter:title"', title);
  page = page.replace("</head>", () => `${markedTags.join("\n")}\n  </head>`);
  return page.replace(emptyRoot, () => `<div id="root">${content}</div>`);
}

const routes = getRoutes();

// Detiene la compilación si no encuentra rutas, para no publicar un sitio con páginas en 404.
if (routes.length === 0) {
  throw new Error(`No se encontraron rutas en ${appFile}`);
}

// La plantilla se lee antes de escribir, porque la portada reemplaza ese mismo archivo.
const template = readFileSync(templateFile, "utf8");

if (!template.includes(emptyRoot)) {
  throw new Error(`${templateFile} no está vacío: ejecutar "pnpm build" completo`);
}

process.env.NODE_ENV = "production";
const { prerenderizarPagina } = await import(pathToFileURL(path.resolve(prerenderFile)).href);

for (const route of routes) {
  const html = await prerenderizarPagina(route);
  writePage(getFileName(route), buildPage(template, route, html));
}

const errorHtml = await prerenderizarPagina("/404");
writePage("404.html", buildErrorPage(template, errorHtml));

console.log(`${routes.length} páginas y 404.html generadas en ${outputFolder}`);
