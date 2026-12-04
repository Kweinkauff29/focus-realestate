import { PageShell } from "../components";
import { pageMetadata } from "../search-metadata";
import { sitePath } from "../site-path";

const title = "Compare four Bonita Springs and Estero communities";

export const metadata = pageMetadata(
  "/compare-southwest-florida-communities",
  `${title} | Ursula Weinkauff`,
  "Compare beach access, club membership, and rental questions for Pelican Landing, The Colony, Bonita Bay, and Shadow Wood at The Brooks.",
);

const communities = [
  {
    name: "Pelican Landing",
    beach: "The community association offers access to its beach park on Big Hickory Island.",
    club: "Ask the golf club about membership and confirm what transfers with a specific property.",
    listings: "/pelican-landing-homes-for-sale",
    source: "Pelican Landing Community Association",
    url: "https://www.pelicanlanding.com/",
  },
  {
    name: "The Colony at Pelican Landing",
    beach: "Residents share Pelican Landing’s beach park and have access to The Colony’s resident amenities, including the Bay Club and Colony kayak park.",
    club: "The Colony Golf & Country Club has a separate membership.",
    listings: "/the-colony-homes-for-sale",
    source: "The Colony Foundation",
    url: "https://www.thecolonyfoundation.com/about",
  },
  {
    name: "Bonita Bay",
    beach: "The master association maintains a private beach and community parks for residents.",
    club: "Bonita Bay Club operates separately from the association. Ask about club membership and marina fees if you plan to use either.",
    listings: "/bonita-bay-homes-for-sale",
    source: "Bonita Bay association buyer resources",
    url: "https://www.bonitabayresidents.com/realtor-and-buyer-resources",
  },
  {
    name: "Shadow Wood at The Brooks",
    beach: "The Commons Club offers beach access through its Gold membership. Check eligibility and availability before relying on it.",
    club: "Shadow Wood Country Club is separate from The Commons Club. Ask each club about availability, transfer terms and dues.",
    listings: "/shadow-wood-homes-for-sale",
    source: "The Commons Club membership",
    url: "https://www.thecommonsclub.com/membership",
  },
];

export default function CompareCommunitiesPage() {
  return <PageShell title={title} fullWidth>
    <p className="lead">Start with what matters to you. Pelican Landing, The Colony, and Bonita Bay offer beach access through their communities. At Shadow Wood at The Brooks, check availability of a separate Commons Club membership for beach access.</p>
    <div className="community-comparison-grid">
      {communities.map(({ name, beach, club, listings, source, url }) => (
        <article key={name}>
          <h2>{name}</h2>
          <dl className="comparison-list">
            <div><dt>Beach access</dt><dd>{beach}</dd></div>
            <div><dt>Club membership</dt><dd>{club}</dd></div>
          </dl>
          <p><a href={url}>{source} →</a></p>
          <a href={sitePath(listings)}>See homes for sale in {name} →</a>
        </article>
      ))}
    </div>
    <section className="guide-answers">
      <h2>What to verify before making an offer</h2>
      <ul>
        <li>Ask which master, neighborhood or condo associations apply to the address and request each fee schedule.</li>
        <li>Confirm which benefits transfer, which require an application, and whether there are initiation fees or waitlists.</li>
        <li>If you plan to rent, verify minimum stays, rental caps, approvals, and whether tenants can use the amenities.</li>
        <li>Compare upcoming assessments and insurance responsibilities for the specific units or homes you’re considering.</li>
      </ul>
      <a href={sitePath("/pelican-landing-vs-the-colony")}>See the detailed Pelican Landing and Colony comparison →</a>
    </section>
    <a className="button dark" href={sitePath("/contact-us")}>Ask Ursula to compare specific properties</a>
  </PageShell>;
}
