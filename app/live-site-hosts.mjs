const liveHosts = new Set([
  "ursulaweinkauff.com",
  "www.ursulaweinkauff.com",
  "focus-realestate.com",
  "www.focus-realestate.com",
]);

export function isLiveSiteHost(hostname) {
  return liveHosts.has(hostname.toLowerCase());
}
