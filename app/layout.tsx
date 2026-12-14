import type { Metadata } from "next";
import type { CSSProperties } from "react";
import "./globals.css";
import "./editorial.css";
import { sitePath } from "./site-path";
import { WebsiteAssistant } from "./website-assistant";
import { WebsiteTraffic } from "./website-traffic";

import { siteOrigin } from "./search-config.mjs";

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: "Ursula Weinkauff | Focus Group by Local Real Estate",
  description: "Southwest Florida real estate search and local guidance from Ursula Weinkauff and Focus Group by Local Real Estate.",
  icons: { icon: sitePath("/assets/focus-logo.png"), shortcut: sitePath("/assets/focus-logo.png") },
  openGraph: {
    type: "website",
    siteName: "Focus Group by Local Real Estate",
    title: "Ursula Weinkauff | Focus Group by Local Real Estate",
    description: "Search homes and discover communities across Southwest Florida.",
    images: [{ url: `${siteOrigin}/og.png`, width: 1200, height: 630, alt: "Focus Group — Southwest Florida Real Estate" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Focus Group | Southwest Florida Real Estate",
    description: "Local expertise. Global reach.",
    images: [`${siteOrigin}/og.png`],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const assetStyles = {
    "--hero-background-image": `url("${sitePath("/assets/hero-southwest-florida.jpg")}")`,
    "--article-background-image": `url("${sitePath("/assets/fort-myers-beach.jpg")}")`,
    "--coast-background-image": `url("${sitePath("/assets/swfl-coast-aerial-alex-perez.webp")}")`,
    "--sunset-background-image": `url("${sitePath("/assets/naples-pier-sunset-rolando-yera.webp")}")`,
  } as CSSProperties;

  return <html lang="en"><body style={assetStyles}>{children}<WebsiteAssistant /><WebsiteTraffic /></body></html>;
}
