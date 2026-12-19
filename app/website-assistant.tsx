"use client";

import { useEffect } from "react";
import { isLiveSiteHost } from "./live-site-hosts.mjs";

export function WebsiteAssistant() {
  useEffect(() => {
    if (!isLiveSiteHost(window.location.hostname)) return;
    const script = document.createElement("script");
    script.src = "https://sneak-idx-assistant.bonitaspringsrealtors.workers.dev/widget.js?v=2026.12.19";
    script.dataset.site = "ursula-weinkauff";
    script.defer = true;
    document.body.append(script);
    return () => {
      script.remove();
      document.getElementById("sneak-website-assistant")?.remove();
    };
  }, []);
  return null;
}
