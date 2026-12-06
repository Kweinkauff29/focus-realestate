"use client";

import { useEffect, useRef, useState } from "react";
import { sitePath } from "./site-path";

type SearchProps = {
  title: string;
  defaultLocation?: string;
  defaultMinPrice?: string;
  defaultMaxPrice?: string;
  openHouses?: boolean;
  foreclosure?: boolean;
  defaultPropertyType?: string;
  showHeading?: boolean;
  listingAgents?: string;
  includePending?: boolean;
  grid?: boolean;
  pinAgents?: string;
  resultsPerPage?: number;
};

const IDX_SCRIPT = "https://sneak-idx-worker.bonitaspringsrealtors.workers.dev/embed.js?v=2026.12.04.2";
const IDX_HOST = "ursulaweinkauff.com";
const TEAM_AGENT_IDS = "633942,B3233500,B3512909";
const QUICK_SEARCH_SITE = "ursulaweinkauff-com";
const QUICK_SEARCH_HEADING = "Find Your Southwest Florida Dream Home";
const QUICK_SEARCH_REDIRECT = "/quick-search";

export function IdxQuickSearch() {
  const shellRef = useRef<HTMLDivElement>(null);
  const [embedState, setEmbedState] = useState<"checking" | "preview" | "error">("checking");

  useEffect(() => {
    const shell = shellRef.current;
    if (!shell) return;

    const hostname = window.location.hostname.toLowerCase();
    if (hostname !== IDX_HOST && hostname !== `www.${IDX_HOST}`) {
      const previewTimer = window.setTimeout(() => setEmbedState("preview"), 0);
      return () => window.clearTimeout(previewTimer);
    }

    const script = document.createElement("script");
    script.src = IDX_SCRIPT;
    script.async = true;
    script.defer = true;
    script.setAttribute("data-site", QUICK_SEARCH_SITE);
    script.setAttribute("data-widget", "quick-search");
    script.setAttribute("data-target", "#sneak-idx-search-bar");
    script.setAttribute("data-heading", QUICK_SEARCH_HEADING);
    script.setAttribute("data-redirect-url", QUICK_SEARCH_REDIRECT);
    script.addEventListener("error", () => setEmbedState("error"));
    shell.appendChild(script);

    return () => {
      script.remove();
      shell.querySelectorAll(".sneak-idx-widget-container, .sneak-idx-error").forEach((node) => node.remove());
    };
  }, []);

  return (
    <div className="home-search idx-quick-search-shell" ref={shellRef}>
      {embedState === "preview" || embedState === "error" ? (
        <div className="idx-preview-note quick-search-preview" role="status">
          <div>
            <strong>{embedState === "preview" ? "Live home search is secured to the production domain" : "Home search is temporarily unavailable"}</strong>
            <p>
              {embedState === "preview"
                ? "The MLS quick search will load automatically on ursulaweinkauff.com."
                : "Please refresh the page or use the Quick Search link in the navigation."}
            </p>
          </div>
        </div>
      ) : (
        <div
          id="sneak-idx-search-bar"
          data-site={QUICK_SEARCH_SITE}
          data-widget="quick-search"
          data-heading={QUICK_SEARCH_HEADING}
          data-redirect-url={QUICK_SEARCH_REDIRECT}
          style={{ width: "100%", maxWidth: "100%" }}
        />
      )}
    </div>
  );
}

export function IdxSearch({
  title,
  defaultLocation = "",
  defaultMinPrice = "",
  defaultMaxPrice = "",
  defaultPropertyType = "",
  openHouses = false,
  foreclosure = false,
  showHeading = true,
  listingAgents,
  includePending = false,
  grid = false,
  pinAgents = TEAM_AGENT_IDS,
  resultsPerPage = 4,
}: SearchProps) {
  const shellRef = useRef<HTMLDivElement>(null);
  const [embedState, setEmbedState] = useState<"checking" | "preview" | "error">("checking");
  const targetId = grid ? "sneak-idx-grid" : listingAgents ? "sneak-idx-team" : "sneak-idx-pinned";

  useEffect(() => {
    const shell = shellRef.current;
    if (!shell) return;

    const hostname = window.location.hostname.toLowerCase();
    if (hostname !== IDX_HOST && hostname !== `www.${IDX_HOST}`) {
      const previewTimer = window.setTimeout(() => setEmbedState("preview"), 0);
      return () => window.clearTimeout(previewTimer);
    }

    const script = document.createElement("script");
    script.src = IDX_SCRIPT;
    script.async = true;
    script.defer = true;
    script.setAttribute("data-site", "ursula-weinkauff");
    script.setAttribute("data-widget", "search");
    script.setAttribute("data-target", `#${targetId}`);
    if (!grid) script.setAttribute("data-params", `results_per_page=${resultsPerPage}${includePending ? "&status=All" : ""}`);
    if (defaultLocation) script.setAttribute("data-location", defaultLocation);
    if (defaultMinPrice) script.setAttribute("data-min-price", defaultMinPrice);
    if (defaultMaxPrice) script.setAttribute("data-max-price", defaultMaxPrice);
    if (foreclosure) script.setAttribute("data-foreclosure", "1");
    if (openHouses) script.setAttribute("data-open-houses", "true");
    if (defaultPropertyType) script.setAttribute("data-property-type", defaultPropertyType);
    if (grid) {
      script.setAttribute("data-layout", "grid");
      script.setAttribute("data-agent", pinAgents);
      script.setAttribute("data-pin-agents", pinAgents);
    } else if (listingAgents) {
      script.setAttribute("data-agent", listingAgents);
      script.setAttribute("data-heading", title);
    } else {
      script.setAttribute("data-pin-agents", pinAgents);
    }
    script.addEventListener("error", () => setEmbedState("error"));
    shell.appendChild(script);

    return () => {
      script.remove();
      shell.querySelectorAll(".sneak-idx-widget-container, .sneak-idx-error").forEach((node) => node.remove());
    };
  }, [defaultLocation, defaultMaxPrice, defaultMinPrice, defaultPropertyType, foreclosure, grid, includePending, listingAgents, openHouses, pinAgents, resultsPerPage, targetId, title]);

  return (
    <section className="idx-browser" aria-labelledby={showHeading ? "idx-title" : undefined}>
      {showHeading && (
        <div className="idx-heading">
          <div>
            <div className="eyebrow">Property Search</div>
            <h1 id="idx-title">{title}</h1>
          </div>
        </div>
      )}
      {foreclosure && <p>Search active foreclosure and bank-owned listings reported by the MLS. <a className="text-link" href={sitePath("/contact-us")}>Ask Ursula about buying a foreclosure.</a></p>}
      <div className="idx-widget-shell" ref={shellRef}>
        {embedState === "preview" || embedState === "error" ? (
          <div className="idx-preview-note" role="status">
            <div>
              <strong>{embedState === "preview" ? "Live IDX is secured to the production domain" : "Property search is temporarily unavailable"}</strong>
              <p>
                {embedState === "preview"
                  ? "The MLS provider permits this embedded search on ursulaweinkauff.com. It will load automatically on the live website."
                  : "Please refresh the page or contact Ursula for current property information."}
              </p>
            </div>
          </div>
        ) : (
          <div
            id={targetId}
            data-site="ursula-weinkauff"
            data-widget="search"
            data-layout={grid ? "grid" : undefined}
            data-agent={grid ? pinAgents : listingAgents}
            data-heading={listingAgents ? title : undefined}
            data-pin-agents={listingAgents && !grid ? undefined : pinAgents}
            data-location={defaultLocation || undefined}
            data-min-price={defaultMinPrice || undefined}
            data-max-price={defaultMaxPrice || undefined}
            data-foreclosure={foreclosure ? "1" : undefined}
            data-open-houses={openHouses ? "true" : undefined}
            data-property-type={defaultPropertyType || undefined}
            style={{ width: "100%", maxWidth: "100%" }}
          />
        )}
      </div>
    </section>
  );
}

export function IdxContactCapture() {
  const target=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const root=target.current;if(!root)return;
    const script=document.createElement("script");script.src=IDX_SCRIPT;script.async=true;
    script.setAttribute("data-site","ursula-weinkauff");script.setAttribute("data-widget","lead-capture");script.setAttribute("data-target","#idx-contact-popup");script.setAttribute("data-heading","Ask Ursula a question");root.appendChild(script);
    return ()=>{script.remove();root.querySelectorAll(".sneak-idx-widget-container,.sneak-idx-error").forEach(node=>node.remove());};
  },[]);
  return <div ref={target} style={{marginTop:24}}><div id="idx-contact-popup" /></div>;
}
