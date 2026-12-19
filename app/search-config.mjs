// GitHub Pages currently serves the Ursula hostname. Set SITE_ORIGIN for a Focus build.
const configuredOrigin = new URL(process.env.SITE_ORIGIN || "https://ursulaweinkauff.com");
if (configuredOrigin.protocol !== "https:" || configuredOrigin.href !== `${configuredOrigin.origin}/` || configuredOrigin.port) {
  throw new Error("SITE_ORIGIN must be an HTTPS origin with no port, path, or query.");
}

export const siteOrigin = configuredOrigin.origin;
export const siteHostname = configuredOrigin.hostname;

export const internationalBuyerPaths = {
  en: "/international-buyers",
  de: "/de/immobilien-in-florida",
};
