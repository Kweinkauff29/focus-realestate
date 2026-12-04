"use client";

import { useEffect } from "react";

export function WebsiteAssistant() {
  useEffect(() => {
    const host = window.location.hostname.toLowerCase();
    if (host !== "ursulaweinkauff.com" && host !== "www.ursulaweinkauff.com") return;
    const script = document.createElement("script");
    script.src = "https://sneak-idx-assistant.bonitaspringsrealtors.workers.dev/widget.js";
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
