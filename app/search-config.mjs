// Set this to the validated HTTPS origin when the custom-domain certificate is ready.
export const siteOrigin = (process.env.SITE_ORIGIN || "https://ursulaweinkauff.com").replace(/\/$/, "");

export const internationalBuyerPaths = {
  en: "/international-buyers",
  de: "/de/immobilien-in-florida",
};
