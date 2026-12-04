import { PageShell } from "../../../components";
import { StaticAlias } from "../../../legacy-content";
import { sitePath } from "../../../site-path";

export const dynamicParams = false;

const legacyListings = [
  { parts: ["featured", "303628758", "347-Piper-Ave-Lehigh-Acres-FL-33974"], title: "347 Piper Ave", key: "32b7c013c8d1f5df2c05fb412ed9edba" },
  { parts: ["featured", "303689069", "8751-Lateen-Ln-Fort-Myers-FL-33919"], title: "8751 Lateen Ln" },
  { parts: ["featured", "303625306", "4442-Wilder-Rd-Naples-FL-34105"], title: "4442 Wilder Rd", key: "38ebadbb74aabba3938a3bea4d5007a4" },
  { parts: ["featured", "303735133", "724-Manhattan-St-E-Lehigh-Acres-FL-33974"], title: "724 Manhattan St E", key: "387f58ffa2fb9e0261d9245207f805e1" },
  { parts: ["featured", "303704834", "24655-Canary-Island-Ct-Bonita-Springs-FL-34134"], title: "24655 Canary Island Ct", key: "cb09ac6c03027ebb1da229875f14fd63" },
  { parts: ["featured", "303717301", "4280-Lemongrass-Dr-Fort-Myers-FL-33916"], title: "4280 Lemongrass Dr", key: "e3fed2011ddfe2564a57029a41f6d065" },
  { parts: ["featured", "303740109", "24970-Goldcrest-Dr-Bonita-Springs-FL-34134"], title: "24970 Goldcrest Dr", key: "0e631fbda844eca0d0f6a7c24f449a0a" },
  { parts: ["FL-BSBOR", "223018256", "21530-Strada-Nuova-Cir-215-Estero-FL-33928"], title: "21530 Strada Nuova Cir #215", article: "/21530-strada-nuova-cir-215-estero-fl-33928-700000" },
];

export function generateStaticParams() {
  return legacyListings.map(({ parts }) => ({ parts }));
}

export default async function LegacyListingDetail({ params }: { params: Promise<{ parts: string[] }> }) {
  const { parts } = await params;
  const listing = legacyListings.find((entry) => entry.parts[1] === parts[1]);
  if (listing?.key) {
    return <StaticAlias
      href={`https://sneak-idx-worker.bonitaspringsrealtors.workers.dev/portal?site=ursula-weinkauff&ccor_listing=${listing.key}`}
      label={`View ${listing.title}`}
    />;
  }

  return <PageShell title={listing?.title ?? "Property Search"}>
    <p>This listing has no current record in our public listing feed.</p>
    {listing?.article && <p><a href={sitePath(listing.article)}>Read the original property article →</a></p>}
    <p><a href={sitePath("/quick-search")}>Search current listings →</a></p>
  </PageShell>;
}
