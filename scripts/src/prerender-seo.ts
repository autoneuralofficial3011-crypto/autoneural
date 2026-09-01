/**
 * Post-build SEO pass.
 *
 * A single-page app ships one `index.html`, so every route would otherwise
 * share one title, description and canonical — and social scrapers, which do
 * not run JavaScript, would see the home page for every link.
 *
 * This script writes a real HTML file per route with that route's head baked
 * in, plus a regenerated sitemap. Run automatically after `vite build`.
 */
import { cpSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  DEFAULT_OG_IMAGE,
  PAGES,
  SITE_URL,
  jsonLdForPage,
  type PageSeo,
} from "../../artifacts/autoneural/src/lib/seo";

const scriptsDir = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(scriptsDir, "..", "..");
const outDir = path.join(root, "artifacts", "autoneural", "dist", "public");

const SEO_START = "<!--seo:start-->";
const SEO_END = "<!--seo:end-->";

function escapeAttr(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function canonicalFor(page: PageSeo): string {
  return page.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${page.path}`;
}

function headFor(page: PageSeo): string {
  const url = canonicalFor(page);
  const title = escapeAttr(page.title);
  const description = escapeAttr(page.description);

  return [
    SEO_START,
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<meta name="keywords" content="${escapeAttr(page.keywords)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${DEFAULT_OG_IMAGE}" />`,
    `<script type="application/ld+json">${jsonLdForPage(page)}</script>`,
    SEO_END,
  ].join("\n    ");
}

/**
 * A short, accurate summary of the page for crawlers that do not execute
 * JavaScript. It is inside <noscript>, so it never double-renders for a real
 * visitor, and the wording matches what the app renders.
 */
function noscriptFor(page: PageSeo): string {
  const links = PAGES.filter((other) => other.path !== page.path)
    .map((other) => `<li><a href="${other.path}">${escapeAttr(other.title.split(" | ")[0])}</a></li>`)
    .join("");

  return [
    "<noscript>",
    `<h1>${escapeAttr(page.title.replace(" | Autoneural", "").replace("Autoneural | ", ""))}</h1>`,
    `<p>${escapeAttr(page.description)}</p>`,
    `<p>Autoneural builds custom AI agents, chatbots, automation, dashboards and websites for businesses. Email <a href="mailto:official@autoneural.in">official@autoneural.in</a> or call <a href="tel:+916297927642">+91 62979 27642</a>.</p>`,
    `<nav aria-label="Site"><ul>${links}</ul></nav>`,
    "</noscript>",
  ].join("");
}

/**
 * The hero portrait is the Largest Contentful Paint element on the home page,
 * but it is referenced from JavaScript, so the browser only discovers it after
 * the bundle parses. Preloading the hashed file shaves a full round trip off
 * LCP. Returns an empty string if the asset is not found, so the build never
 * breaks on a rename.
 */
function heroPreload(): string {
  try {
    const assets = readdirSync(path.join(outDir, "assets"));
    const hero = assets.find(
      (name) => name.startsWith("founders_no_bg-") && name.endsWith(".webp"),
    );

    return hero
      ? `<link rel="preload" as="image" href="/assets/${hero}" fetchpriority="high" />`
      : "";
  } catch {
    return "";
  }
}

function buildSitemap(): string {
  const today = new Date().toISOString().slice(0, 10);

  const entries = PAGES.map((page) =>
    [
      "  <url>",
      `    <loc>${canonicalFor(page)}</loc>`,
      `    <lastmod>${today}</lastmod>`,
      `    <changefreq>${page.changefreq}</changefreq>`,
      `    <priority>${page.priority.toFixed(1)}</priority>`,
      "  </url>",
    ].join("\n"),
  ).join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;
}

function buildRobots(): string {
  return [
    "# https://autoneural.in",
    "User-agent: *",
    "Allow: /",
    "",
    "# Crawlers that add no value and cost bandwidth",
    "User-agent: AhrefsBot",
    "Crawl-delay: 10",
    "",
    "User-agent: SemrushBot",
    "Crawl-delay: 10",
    "",
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    "",
  ].join("\n");
}

function main(): void {
  const templatePath = path.join(outDir, "index.html");
  const template = readFileSync(templatePath, "utf8");

  const start = template.indexOf(SEO_START);
  const end = template.indexOf(SEO_END);

  if (start === -1 || end === -1) {
    throw new Error(
      `Could not find ${SEO_START} / ${SEO_END} in ${templatePath}. ` +
        "index.html must keep those markers for the SEO pass to work.",
    );
  }

  const before = template.slice(0, start);
  const after = template.slice(end + SEO_END.length);
  const preload = heroPreload();

  for (const page of PAGES) {
    // Only the home page paints the hero image above the fold.
    const head = headFor(page) + (page.path === "/" ? `\n    ${preload}` : "");

    const html = (before + head + after).replace(
      '<div id="root"></div>',
      `<div id="root"></div>\n    ${noscriptFor(page)}`,
    );

    if (page.path === "/") {
      writeFileSync(templatePath, html);
    } else {
      const dir = path.join(outDir, page.path.replace(/^\//, ""));
      mkdirSync(dir, { recursive: true });
      writeFileSync(path.join(dir, "index.html"), html);
      // Vercel and Apache both resolve /route to /route.html before /route/,
      // so ship both spellings and neither host needs a redirect.
      cpSync(path.join(dir, "index.html"), `${dir}.html`);
    }
  }

  writeFileSync(path.join(outDir, "sitemap.xml"), buildSitemap());
  writeFileSync(path.join(outDir, "robots.txt"), buildRobots());

  console.log(
    `✓ SEO: ${PAGES.length} routes prerendered, sitemap and robots.txt regenerated`,
  );
}

main();
