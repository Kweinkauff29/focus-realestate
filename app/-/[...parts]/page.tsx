import { PageShell } from "../../components";
import { legacyTopics, StaticAlias } from "../../legacy-content";
import { sitePath } from "../../site-path";

export const dynamicParams = false;

const accountAliases: Record<string, string> = {
  "account/newaccount.php": "/account?mode=signup",
  "WebUser/register": "/account?mode=signup",
  "WebUser/login": "/account",
  "WebUser/forgot_password": "/account",
  "WebUser/account": "/account",
  "ListingSearch/saved_listings": "/account",
  "ListingSearch/saved_searches": "/account",
  "ListingSearch/load_saved_search": "/account",
};

const resources: Record<string, { name: string; url: string }> = {
  Buying: { name: "CFPB home buying guide", url: "https://www.consumerfinance.gov/owning-a-home/" },
  Selling: { name: "NAR home selling guide", url: "https://www.nar.realtor/the-facts/consumer-guide-preparing-to-sell-your-home" },
  "Property & Ownership": { name: "CFPB tools for homeowners", url: "https://www.consumerfinance.gov/consumer-tools/mortgages/" },
  "Closing & Title": { name: "CFPB guide to closing", url: "https://www.consumerfinance.gov/owning-a-home/close/" },
  Financing: { name: "CFPB mortgage resources", url: "https://www.consumerfinance.gov/consumer-tools/mortgages/" },
};

export function generateStaticParams() {
  return [
    { parts: ["Home", "privacy"] },
    { parts: ["Home", "dmca"] },
    ...Object.keys(accountAliases).map((path) => ({ parts: path.split("/") })),
    ...Object.keys(legacyTopics).map((path) => ({ parts: path.replace(/^\/-\//, "").split("/").filter(Boolean) })),
  ];
}

export default async function LegacyRoute({ params }: { params: Promise<{ parts: string[] }> }) {
  const { parts } = await params;
  const route = parts.join("/");
  if (Object.hasOwn(accountAliases, route)) {
    return <StaticAlias href={accountAliases[route]} label="Open your property search account" />;
  }

  if (route === "Home/privacy") return <PageShell title="Website Privacy">
    <p>When you submit a form, Focus Group receives the contact details and information you enter so the team can respond to your request.</p>
    <p>When you sign in to the property search, the site can save your favorites and searches. Your listing activity can be shared with Ursula’s team so they can help with your search.</p>
    <p><a href={sitePath("/contact-us")}>Contact Focus Group with privacy questions or requests →</a></p>
  </PageShell>;
  if (route === "Home/dmca") return <PageShell title="Copyright Concerns">
    <p>If you believe material on this site infringes your copyright, please contact Focus Group with the address of the page, a description of the material and a way to reach you.</p>
    <p><a href={sitePath("/contact-us")}>Contact Focus Group →</a></p>
  </PageShell>;

  const topic = legacyTopics[`/-/${route}`] ?? legacyTopics[`/-/${route}/`];
  const resource = resources[topic.group];
  return <PageShell title={topic.title} eyebrow={topic.group}>
    <p className="lead">For guidance on this topic, use the resources below or talk with Ursula’s team about your Southwest Florida real estate plans.</p>
    <p><a href={resource.url}>{resource.name} →</a></p>
    <p><a href={sitePath("/contact-us")}>Contact Focus Group →</a></p>
    <p><a href={sitePath("/buyerseller-info")}>All buyer and seller resources →</a></p>
  </PageShell>;
}
