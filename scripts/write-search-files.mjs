import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { siteOrigin } from "../app/search-config.mjs";

const output = resolve("dist/client");
const origin = new URL(siteOrigin).origin;

// Only publish primary URLs explicitly declared in the rendered HTML.
const canonical = /<link rel="canonical" href="([^"]+)"/;
const blocked = /<meta name="robots" content="[^"]*noindex/;
const preferred = new Set();
for (const path of readdirSync(output, { recursive: true })) {
  if (!path.endsWith(".html") || path === "404.html") continue;
  const html = readFileSync(join(output, path), "utf8");
  const url = canonical.exec(html)?.[1];
  if (!url || blocked.test(html) || new URL(url).origin !== origin) continue;
  if (/-homes-for-sale|homes-for-sale-in-|^luxury-homes-/.test(path) && /(?:under-\d+|\d+-to-\d+)\.html$/.test(path)) continue;
  preferred.add(new URL(url).href);
}
if (!preferred.has(`${origin}/`) || preferred.size < 20) {
  throw new Error(`Sitemap is missing expected canonical pages (${preferred.size} found)`);
}

const escaped = (url) => url.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const items = [...preferred].sort().map((url) => `  <url><loc>${escaped(url)}</loc></url>`);
writeFileSync(join(output, "sitemap.xml"), [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...items,
  "</urlset>",
  "",
].join("\n"));
writeFileSync(join(output, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`);
console.log(`Published ${preferred.size} canonical URLs in sitemap.xml.`);
