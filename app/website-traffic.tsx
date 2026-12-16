"use client";

import { useEffect } from "react";
import { isLiveSiteHost } from "./live-site-hosts.mjs";

const endpoint = "https://sneak-idx-worker.bonitaspringsrealtors.workers.dev/idx/v1/website-visit";
const sessionTimeout = 30 * 60_000;
const browserLifetime = 90 * 24 * 60 * 60_000;
const bucketLength = 15 * 60_000;
const storageKey = "focus-traffic-v1";

type BrowserVisit = { browser: string; issued: number; session: string; active: number; bucket?: number };

export function WebsiteTraffic() {
  useEffect(() => {
    if (!isLiveSiteHost(location.hostname)) return;
    const privacy = navigator as Navigator & { globalPrivacyControl?: boolean };
    if (privacy.globalPrivacyControl || navigator.doNotTrack === "1") return;

    const track = () => {
      if (document.visibilityState !== "visible") return;
      try {
        const now = Date.now();
        const bucket = Math.floor(now / bucketLength);
        let visit: BrowserVisit | null = JSON.parse(localStorage.getItem(storageKey) || "null");
        if (!visit?.browser || !visit.issued || now - visit.issued >= browserLifetime) {
          visit = { browser: crypto.randomUUID(), issued: now, session: crypto.randomUUID(), active: now };
        } else if (!visit.session || now - visit.active >= sessionTimeout || now < visit.active) {
          visit.session = crypto.randomUUID();
          delete visit.bucket;
        }

        const shouldSend = visit.bucket !== bucket;
        visit.active = now;
        visit.bucket = bucket;
        localStorage.setItem(storageKey, JSON.stringify(visit));
        if (!shouldSend) return;

        void fetch(endpoint, {
          method: "POST",
          body: `${visit.browser}:${visit.session}`,
          credentials: "omit",
          keepalive: true,
          referrerPolicy: "no-referrer",
        }).then(response => {
          if (response.status === 429 || response.status >= 500) retryOnNextVisit();
        }).catch(retryOnNextVisit);

        function retryOnNextVisit() {
          try {
            const saved = JSON.parse(localStorage.getItem(storageKey) || "null") as BrowserVisit | null;
            if (saved?.session === visit?.session && saved?.bucket === bucket) {
              delete saved.bucket;
              localStorage.setItem(storageKey, JSON.stringify(saved));
            }
          } catch { /* Traffic reporting must never interrupt the site. */ }
        }
      } catch { /* This browser does not support persistent traffic measurement. */ }
    };

    track();
    document.addEventListener("visibilitychange", track);
    window.addEventListener("pageshow", track);
    return () => {
      document.removeEventListener("visibilitychange", track);
      window.removeEventListener("pageshow", track);
    };
  }, []);

  return null;
}
