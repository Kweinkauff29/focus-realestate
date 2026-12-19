import { copyFileSync, existsSync, mkdirSync, renameSync, readdirSync, rmdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { siteHostname } from "../app/search-config.mjs";

const outputDirectory = resolve("dist/client");
const basePath = (process.env.PAGES_BASE_PATH || "").replace(/\/$/, "");

if (basePath && !/^\/[A-Za-z0-9._/-]+$/.test(basePath)) {
  throw new Error(`Invalid PAGES_BASE_PATH: ${basePath}`);
}

// Vinext encodes the plus sign in the exported filename. GitHub Pages
// decodes the incoming URL before resolving a file from the artifact.
const openHousesDirectory = join(outputDirectory, "idx", "search", "homes-for-sale", "any");
for (const extension of ["html", "rsc"]) {
  const encoded = join(openHousesDirectory, `any%2B_open.${extension}`);
  const decoded = join(openHousesDirectory, `any+_open.${extension}`);
  if (existsSync(encoded)) renameSync(encoded, decoded);
}

writeFileSync(join(outputDirectory, "CNAME"), `${siteHostname}\n`);

// GitHub Pages serves a legacy URL ending in "/" from its directory index.
// Keep the exported .html files for the slashless URLs as well.
function addLegacyDirectoryIndexes(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) {
      addLegacyDirectoryIndexes(path);
    } else if (entry.name.endsWith(".html") && entry.name !== "index.html") {
      const indexDirectory = path.slice(0, -".html".length);
      mkdirSync(indexDirectory, { recursive: true });
      copyFileSync(path, join(indexDirectory, "index.html"));
    }
  }
}

for (const prefix of ["-", "idx"]) {
  addLegacyDirectoryIndexes(join(outputDirectory, prefix));
}

if (!basePath) {
  console.log("GitHub Pages root deployment needs no asset relocation.");
  process.exit(0);
}

const baseSegments = basePath.split("/").filter(Boolean);
const generatedAssets = join(outputDirectory, ...baseSegments, "_next");
const publishedAssets = join(outputDirectory, "_next");

if (!existsSync(generatedAssets)) {
  throw new Error(`Expected generated assets at ${generatedAssets}`);
}

if (existsSync(publishedAssets)) {
  throw new Error(`Refusing to replace existing assets at ${publishedAssets}`);
}

renameSync(generatedAssets, publishedAssets);

let directory = dirname(generatedAssets);
while (directory !== outputDirectory && readdirSync(directory).length === 0) {
  const parent = dirname(directory);
  rmdirSync(directory);
  directory = parent;
}

console.log(`Prepared static assets for GitHub Pages base path ${basePath}.`);
