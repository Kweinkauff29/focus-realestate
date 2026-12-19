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

// Published iHOUSEweb MLS detail paths matched to public IDX records by MLS number.
const mlsListings = [
  ["226043000", "24970-Goldcrest-Dr-Bonita-Springs-FL-34134", "0e631fbda844eca0d0f6a7c24f449a0a"],
  ["226041935", "724-Manhattan-St-E-Lehigh-Acres-FL-33974", "387f58ffa2fb9e0261d9245207f805e1"],
  ["226037759", "4280-Lemongrass-Dr-Fort-Myers-FL-33916", "e3fed2011ddfe2564a57029a41f6d065"],
  ["226034926", "24655-Canary-Island-Ct-202-Bonita-Springs-FL-34134", "cb09ac6c03027ebb1da229875f14fd63"],
  ["226023989", "347-Piper-Ave-Lehigh-Acres-FL-33974", "32b7c013c8d1f5df2c05fb412ed9edba"],
  ["226023042", "4442-Wilder-Rd-Naples-FL-34105", "38ebadbb74aabba3938a3bea4d5007a4"],
  ["226045077", "17951-Bonita-National-Blvd-426-Bonita-Springs-FL-34135", "61159b8bb14d1e66cedfd63364f97b8b"],
  ["226045065", "3631-Wild-Pines-Dr-302-Bonita-Springs-FL-34134", "e60577349cb446cabc410ac188e2dca4"],
  ["226045223", "15385-Scrub-Jay-Ln-Bonita-Springs-FL-34135", "df7f78858c367018ae01ff70da96ad11"],
  ["226044698", "27065-Belle-Rio-Dr-Bonita-Springs-FL-34134", "9454dca1eea27c2827183028b681ed3d"],
  ["226043030", "85-3rd-St-Bonita-Springs-FL-34134", "2698f28106dd0e6a65578bc0e787e949"],
  ["226044727", "459-E-Valley-Dr-Bonita-Springs-FL-34134", "dc3dae19c4b7cf2a363cff6bd37b84db"],
  ["226045106", "13181-Southampton-Dr-Bonita-Springs-FL-34135", "7254b07d74620a63b7c4246221301b17"],
  ["226045120", "3620-Gulf-Harbor-Ct-Bonita-Springs-FL-34134", "40a5de98131e2618047db7dcc7c8ceff"],
  ["226044809", "26235-Hickory-Blvd-6D-Bonita-Springs-FL-34134", "39ff64106a13d807e66187cf20090b47"],
  ["226043982", "104-Curacao-Ln-Bonita-Springs-FL-34134", "5a09ef3e2fc3f9ac8a8b3a6012278fba"],
  ["2026051755", "8736-River-Homes-Ln-7105-Bonita-Springs-FL-34135", "566af1797841cf6408b64d7a71369337"],
  ["226031864", "13560-Southampton-Dr-Bonita-Springs-FL-34135", "db259abcd6e618ec75cac9ab8a8d4ded"],
  ["226044905", "260-Barefoot-Beach-Blvd-303-Bonita-Springs-FL-34134", "cf8dbb0952280895e0cd31fb5703e658"],
  ["226044849", "26636-Southern-Pines-Dr-103-Bonita-Springs-FL-34134", "618a2a1ee3c6735ee79a67af6af301b3"],
  ["226044800", "3566-Heron-Cove-Ct-Bonita-Springs-FL-34134", "f54ea063e7c8a109beab4d4941e0a1ad"],
  ["226044856", "269-Barefoot-Beach-Blvd-PH3-Bonita-Springs-FL-34134", "e57ea7655abda6168e0b2e41269fe173"],
  ["226044113", "11535-Forest-Mere-Dr-Bonita-Springs-FL-34134", "7c9a7ceebd0bb04d37fd990792b83182"],
  ["226044774", "25850-Hickory-Blvd-A104-Bonita-Springs-FL-34134", "0ac459b6dcd6c365102ee339e22ac1dd"],
  ["2026043809", "226-3rd-St-111-Bonita-Springs-FL-34134", "3e3b0cc1470d67a40fee9e61b5712927"],
  ["226044633", "16045-Starglazer-Pl-Bonita-Springs-FL-34135", "93ce9660807afb5fd630da6ac478e87b"],
].map(([id, slug, key]) => ({
  parts: ["FL-BSBOR", id, slug],
  title: slug.replaceAll("-", " "),
  key,
  article: undefined,
}));

const listings = [...legacyListings, ...mlsListings];

export function generateStaticParams() {
  return listings.map(({ parts }) => ({ parts }));
}

export default async function LegacyListingDetail({ params }: { params: Promise<{ parts: string[] }> }) {
  const { parts } = await params;
  const listing = listings.find((entry) => entry.parts.join("/") === parts.join("/"));
  if (listing?.key) {
    return <StaticAlias
      href={`https://sneak-idx-worker.bonitaspringsrealtors.workers.dev/portal/ursula-weinkauff?ccor_listing=${listing.key}`}
      label={`View ${listing.title}`}
    />;
  }

  return <PageShell title={listing?.title ?? "Property Search"}>
    <p>This listing has no current record in our public listing feed.</p>
    {listing?.article && <p><a href={sitePath(listing.article)}>Read the original property article →</a></p>}
    <p><a href={sitePath("/quick-search")}>Search current listings →</a></p>
  </PageShell>;
}
