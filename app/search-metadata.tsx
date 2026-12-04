import type { Metadata } from "next";
import { internationalBuyerPaths, siteOrigin } from "./search-config.mjs";
import { sitePath } from "./site-path";

const name = "Ursula Weinkauff";
export const agentProfile = "https://www.realtor.com/realestateagents/Ursula-Weinkauff_Naples_FL_689455_637994847";
const publisherId = `${siteOrigin}/#focus-group`;
const agentId = `${siteOrigin}/about-us#ursula-weinkauff`;

function absolute(path: string) {
  return new URL(sitePath(path), siteOrigin).href;
}

export function pageMetadata(path: string, title: string, description: string, language?: "en" | "de"): Metadata {
  const url = absolute(path);
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: language ? { en: absolute(internationalBuyerPaths.en), de: absolute(internationalBuyerPaths.de) } : undefined,
    },
    openGraph: {
      type: "website",
      siteName: "Focus Group by Local Real Estate",
      title,
      description,
      url,
      locale: language === "de" ? "de_DE" : "en_US",
      images: [{ url: absolute("/og.png"), width: 1200, height: 630, alt: "Focus Group by Local Real Estate" }],
    },
  };
}

export function SearchData({ kind }: { kind: "home" | "profile" }) {
  const person = {
    "@type": "Person",
    "@id": agentId,
    name,
    url: absolute("/about-us"),
    image: absolute("/assets/ursula.jpg"),
    jobTitle: "Broker Associate",
    knowsLanguage: ["en", "de"],
    worksFor: { "@id": publisherId },
    sameAs: [agentProfile, "https://www.linkedin.com/in/ursulaweinkauff"],
  };
  const business = {
    "@type": "RealEstateAgent",
    "@id": publisherId,
    name: "Focus Group by Local Real Estate",
    url: absolute("/"),
    telephone: "+1-239-297-2777",
    logo: absolute("/assets/focus-logo.png"),
    employee: { "@id": agentId },
    areaServed: ["Bonita Springs", "Estero", "Naples", "Fort Myers", "Fort Myers Beach"],
  };
  const page = kind === "home" ? {
    "@type": "WebSite", url: absolute("/"), name: business.name, publisher: { "@id": publisherId },
  } : {
    "@type": "ProfilePage", url: absolute("/about-us"), mainEntity: { "@id": agentId },
  };
  const graph = { "@context": "https://schema.org", "@graph": [page, person, business] };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }} />;
}
