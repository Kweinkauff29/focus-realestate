import { PageShell } from "../components";
import { pageMetadata } from "../search-metadata";
import { sitePath } from "../site-path";

const title = "Pelican Landing vs. The Colony in Bonita Springs";
const colonyFoundation = "https://www.thecolonyfoundation.com/about";
const pelicanAssociation = "https://www.pelicanlanding.com/";

export const metadata = pageMetadata(
  "/pelican-landing-vs-the-colony",
  `${title} | Ursula Weinkauff`,
  "Compare the shared beach park, The Colony’s Bay Club, golf membership and property costs before buying in Pelican Landing or The Colony.",
);

export default function CommunityComparisonPage() {
  return <PageShell title={title}>
    <p>From the Focus Group team of <a href={sitePath("/about-us")}>Ursula Weinkauff</a></p>
    <p className="lead">The Colony is a gated community within Pelican Landing. Residents of The Colony can use Pelican Landing’s shared amenities and have access to resident amenities within The Colony, including the Bay Club. Membership at The Colony Golf &amp; Country Club is separate.</p>

    <section className="guide-answers">
      <h2>Compare what comes with the address</h2>
      <dl className="comparison-list">
        <div><dt>Beach and recreation</dt><dd>Both share access to the Pelican Landing Beach Park on Big Hickory Island and to facilities such as the community center, tennis courts and sailing facilities.</dd></div>
        <div><dt>Bay Club and kayaking</dt><dd>The Colony Foundation lists its Bay Club dining facilities and the kayak park inside The Colony as amenities for Colony residents. Confirm guest access and any fees with the Foundation.</dd></div>
        <div><dt>Golf membership</dt><dd>Check club membership separately from association dues. If golf matters to you, ask the club about eligibility, availability and costs before making an offer.</dd></div>
        <div><dt>Property types</dt><dd>Compare villas and single-family homes with neighborhood condos across Pelican Landing. Within The Colony, you can also compare mid-rise and high-rise residences with villas and single-family homes.</dd></div>
      </dl>
    </section>

    <section className="guide-answers">
      <h2>What to ask on a showing</h2>
      <p>Start with two or three properties you’d consider living in. Ask for the association documents for each address, then compare all recurring dues, any planned assessments, what insurance the association carries, and the rental rules. If you’re buying a condo, also ask what the unit owner is responsible for maintaining and insuring.</p>
      <p>Confirm specific amenities with the <a href={pelicanAssociation}>Pelican Landing Community Association</a> and <a href={colonyFoundation}>The Colony Foundation</a>.</p>
    </section>

    <ul className="guide-links">
      <li><a href={sitePath("/pelican-landing-homes-for-sale")}>See homes in Pelican Landing</a></li>
      <li><a href={sitePath("/the-colony-homes-for-sale")}>See homes in The Colony</a></li>
    </ul>
    <p><a href={sitePath("/compare-southwest-florida-communities")}>Compare Bonita Bay and Shadow Wood too →</a></p>
    <a className="button dark" href={sitePath("/contact-us")}>Compare properties with Ursula</a>
  </PageShell>;
}
