import type { Metadata } from "next";
import updates from "../monthly-updates.json";
import { PublishedPosts } from "../published-posts";
import { AreaChart } from "../area-chart";
import { ContactForm, PageShell, ProfileAside, SiteFooter, SiteHeader } from "../components";
import { IdxSearch } from "../idx-search";
import { legacySlugs, locations, testimonials } from "../site-data";
import { sitePath } from "../site-path";
import { agentProfile, pageMetadata, SearchData } from "../search-metadata";
import { LegacyContent, RestoredSection, StaticAlias, legacyBlogPosts as blogPosts, legacyTopics } from "../legacy-content";

type RouteProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

type AreaGuideData = {
  name: string;
  seo: string;
  facts: string[];
  english: string;
  german: string;
  listingsSlug?: string;
  charts: Array<{ kicker: string; title: string; src: string; note: string }>;
};

const areaGuides: Record<string, AreaGuideData> = {
  "pelican-landing-area-info": {
    name: "Pelican Landing",
    seo: "Explore Pelican Landing homes for sale, Pelican Landing condos for sale, Pelican Landing real estate, and Pelican Landing waterfront homes in Bonita Springs, Florida.",
    listingsSlug: "pelican-landing-homes-for-sale",
    facts: ["Bonita Springs, Florida", "2,300+ Acre Master-Planned Community", "Estero Bay Location", "34-Acre Private Beach Park", "12 Har-Tru Tennis Courts", "6 Pickleball Courts", "3 Championship Golf Courses"],
    english: "Pelican Landing in Bonita Springs, is a naturally beautiful community where residents have access to a one-of-a-kind Private Island Beach Park • Coconut Point Marina on Estero Bay with Sailing Center where residents can check out sailboats & kayaks, and enjoy complimentary sailing lessons • Canoe/Kayak Park • Community Center where residents gather to play games and socialize • Fitness Center • 2 Bocce Courts • 12 Tennis courts • 6 Pickleball courts • 3 fishing piers • Butterfly Garden, all nestled in amongst the protected nature preserve areas and there are 2 Country Clubs with three 18-hole golf courses between them. The community is also close to a variety of shopping, dining, and entertainment options, making it a popular choice for those looking for a peaceful and convenient place to call home. Whatever type of home you desire, from a cottage overlooking a golf course, a custom estate home to a high-rise condo overlooking the Gulf, you will find within Pelican Landing.",
    german: "Pelican Landing in Bonita Springs ist eine natürlich schöne Community, in der die Bewohner Zugang zu einem einzigartigen Privatinsel-Strandpark haben • Coconut Point Marina in der Estero Bay mit Segelzentrum, wo die Bewohner Segelboote und Kajaks ausleihen und kostenlos Segelunterricht genießen können • Kanu-/Kajakpark • Community Zentrum, in dem sich die Bewohner versammeln, um Spiele zu spielen und Kontakte zu knüpfen • Fitnesscenter • 2 Bocciaplätze • 12 Tennisplätze • 6 Pickleball-Plätze • 3 Boot Angelstege • Schmetterlingsgarten, alles eingebettet in die geschützten Naturschutzgebiete und es gibt 2 Country Clubs mit drei 18-Loch-Golfplätzen innnerhalb der Community. Pelican Landing liegt auch in der Nähe einer Vielzahl von Einkaufs-, Speise- und Unterhaltungsmöglichkeiten, was sie zu einer beliebten Wahl für diejenigen macht, die einen ruhigen und bequemen Ort suchen, in dem sie sich Zuhause fühlen können. Welche Art von Immobilie Sie sich auch immer wünschen, von einem Cottage mit Blick auf einen Golfplatz, einem luxuriösen Anwesen bis hin zu einer Eigentumswohnung in einem Hochhaus mit Blick auf den Golf, Sie werden in Pelican Landing fündig.",
    charts: [
      { kicker: "Monthly Trend", title: "New Listings", src: "https://bonitaestero.stats.showingtime.com/infoserv/s-v1/cUVM-rRc?w=438&h=329", note: "Track listing activity as new Pelican Landing properties come to market." },
      { kicker: "Monthly Trend", title: "Closed Sales", src: "https://bonitaestero.stats.showingtime.com/infoserv/s-v1/cUV1-Th5?w=438&h=329", note: "See how closed transaction volume has moved over time." },
      { kicker: "Current Inventory", title: "Homes for Sale", src: "https://bonitaestero.stats.showingtime.com/infoserv/s-v1/cUVJ-K44?w=901&h=676", note: "A quick visual snapshot of active Pelican Landing inventory." },
    ],
  },
  "the-colony-area-info": {
    name: "The Colony",
    seo: "Explore The Colony at Pelican Landing homes for sale, The Colony condos for sale, The Colony high-rise condos, and The Colony real estate in Bonita Springs, Florida.",
    listingsSlug: "the-colony-homes-for-sale",
    facts: ["Bonita Springs, Florida", "Phase II of Pelican Landing", "Developed by WCI", "Estero Bay Bay Club", "Beach Park Access", "Tennis & Pickleball", "High-Rise to Golf Villa Options"],
    english: "The Colony at Pelican Landing is an upscale gated community located in Bonita Springs, Florida. The community offers a range of amenities including golf, tennis, pickle ball, bay club, boating, kayak & canoe and a beach park. The Colony is known for its luxury homes, resort-style amenities, and its location near some of Southwest Florida's best shopping, dining, and entertainment.",
    german: "The Colony at Pelican Landing ist eine gehobene Community in Bonita Springs, Florida. Die Community bietet eine Reihe von Annehmlichkeiten, darunter Golf, Tennis, Pickle Ball, Bay Club, Bootfahren, Kajak und Kanu sowie einen Beach park. The Colony ist bekannt für seine luxuriösen Häuser, Annehmlichkeiten im Resort-Stil und seine Lage in der Nähe einiger der besten Einkaufsmöglichkeiten, Restaurants und Unterhaltungsmöglichkeiten im Südwesten Floridas.",
    charts: [
      { kicker: "Monthly Trend", title: "New Listings", src: "https://bonitaestero.stats.showingtime.com/infoserv/s-v1/cUci-yFW?w=438&h=329", note: "Track listing activity as new The Colony properties come to market." },
      { kicker: "Monthly Trend", title: "Closed Sales", src: "https://bonitaestero.stats.showingtime.com/infoserv/s-v1/cUcJ-13X?w=438&h=329", note: "See how closed transaction volume has moved over time." },
      { kicker: "Current Inventory", title: "Homes for Sale", src: "https://bonitaestero.stats.showingtime.com/infoserv/s-v1/cUcW-pEH?w=901&h=676", note: "A quick visual snapshot of active The Colony inventory." },
    ],
  },
  "bonita-bay-area-info": {
    name: "Bonita Bay",
    seo: "Explore Bonita Bay homes for sale, Bonita Bay condos for sale, Bonita Bay real estate, Bonita Bay luxury homes, Bonita Bay high-rise residences, and Bonita Bay waterfront lifestyle in Bonita Springs, Florida.",
    listingsSlug: "bonita-bay-homes-for-sale",
    facts: ["Bonita Springs, Florida", "2,400-Acre Master-Planned Community", "Private Beach Access", "Bonita Bay Marina", "12 Miles of Recreational Paths", "Condos to Estate Homes", "Gated Luxury Lifestyle"],
    english: "Bonita Bay is a world class 2400 acre master-planned gated community in Bonita Springs, Florida. It is known for its luxurious homes, golf courses, marina, and diverse amenities, including tennis courts, beach clubs, and nature trails. The community offers a variety of Real Estate options, ranging from condominiums, villas, high-rise residences and single-family homes to custom estate homes. Bonita Bay is considered a top destination for those seeking an upscale, amenity-rich lifestyle in Southwest Florida.",
    german: "Bonita Bay ist eine erstklassige, 2400 Hektar große Community in Bonita Springs, Florida. Es ist bekannt für seine luxuriösen Häuser, Golfplätze, der Marina und verschiedene Annehmlichkeiten, darunter Tennisplätze, Beach Clubs und Naturpfade. Die Gemeinde bietet eine Vielzahl von Immobilienoptionen an, die von Eigentumswohnungen, Villen, Hochhäusern und Einfamilienhäusern bis hin zu luxuriösen Anwesen reichen. Bonita Bay gilt als Top-Reiseziel für diejenigen, die einen gehobenen, an Annehmlichkeiten reichen Lebensstil im Südwesten Floridas suchen.",
    charts: [
      { kicker: "Current Inventory", title: "Homes for Sale", src: "https://bonitaestero.stats.showingtime.com/infoserv/s-v1/cUNU-VMU?w=438&h=329", note: "A quick visual snapshot of active Bonita Bay inventory." },
      { kicker: "Monthly Trend", title: "New Listings", src: "https://bonitaestero.stats.showingtime.com/infoserv/s-v1/cUNp-d7Z?w=438&h=329", note: "Track listing activity as new Bonita Bay properties come to market." },
      { kicker: "Monthly Trend", title: "Closed Sales", src: "https://bonitaestero.stats.showingtime.com/infoserv/s-v1/cUNk-Lb9?w=901&h=676", note: "See how closed transaction volume has moved over time." },
    ],
  },
  "esplanade-lake-club-area-info": {
    name: "Esplanade Lake Club",
    listingsSlug: "esplanade-homes-for-sale",
    seo: "Explore Esplanade Lake Club homes for sale, Esplanade Lake Club real estate, Esplanade Lake Club Fort Myers homes, Esplanade Lake Club waterfront homes, and Esplanade Lake Club boating lifestyle in Southwest Florida.",
    facts: ["Fort Myers, Florida", "Lake Como Setting", "350+ Acres of Freshwater", "Boats up to 23 Feet", "Boat Ramp & Kayak Launch", "Bahama Bar & Resort Pool", "Tennis, Pickleball & Bocce"],
    english: "Esplanade Lake Club is a resort-style waterfront community in Fort Myers, Florida, centered around Lake Como and designed for buyers who want a luxury, amenity-rich lifestyle. The community is known for its boating access, Bahama Bar, resort-style pool, sports courts, walking trails, and social lifestyle programming. Real estate options include villas and single-family homes with lake, preserve, and resort-inspired surroundings. Esplanade Lake Club is a popular destination for buyers looking for waterfront living, modern homes, and an active Southwest Florida lifestyle.",
    german: "Esplanade Lake Club ist eine Resort-Community am Wasser in Fort Myers, Florida, die sich rund um den Lake Como erstreckt und sich an Käufer richtet, die einen luxuriösen Lebensstil mit vielen Annehmlichkeiten suchen. Die Community ist bekannt für ihren Zugang zum Wasser, die Bahama Bar, den Resort-Pool, Sportplätze, Spazierwege und ein aktives soziales Lifestyle-Programm. Die Immobilienoptionen umfassen Villen und Einfamilienhäuser mit Blick auf den See, Naturflächen und ein modernes, resortähnliches Wohnumfeld. Esplanade Lake Club ist eine beliebte Wahl für Käufer, die modernes Wohnen am Wasser und einen aktiven Lebensstil im Südwesten Floridas suchen.",
    charts: [
      { kicker: "Monthly Trend", title: "New Listings", src: "https://bonitaestero.stats.showingtime.com/infoserv/s-v1/cUG2-a2f?w=438&h=329", note: "Track listing activity as new Esplanade Lake Club properties come to market." },
      { kicker: "Monthly Trend", title: "Closed Sales", src: "https://bonitaestero.stats.showingtime.com/infoserv/s-v1/cUGT-2Ml?w=438&h=329", note: "See how closed transaction volume has moved over time." },
      { kicker: "Current Inventory", title: "Homes for Sale", src: "https://bonitaestero.stats.showingtime.com/infoserv/s-v1/cUGZ-x5W?w=901&h=676", note: "A quick visual snapshot of active Esplanade Lake Club inventory." },
    ],
  },
  "bonita-national-golf-country-club-area-info": {
    name: "Bonita National",
    listingsSlug: "bonita-national-homes-for-sale",
    seo: "Explore Bonita National homes for sale, Bonita National condos for sale, Bonita National golf homes, Bonita National real estate, and Bonita National bundled golf living in Bonita Springs, Florida.",
    facts: ["Bonita Springs, Florida", "Gated Golf Community", "Championship Golf Course", "Wildlife Preserve Setting", "Resort-Style Pool", "Fitness Center & Spa", "Close to Beaches, Shopping & Dining"],
    english: "Bonita National Golf and Country Club is a golf course and residential community located in Bonita Springs, Florida. This beautiful gated community is designed around a wildlife preserve and offers a variety of amenities, including a championship golf course, a clubhouse, a resort-style pool, fitness center, tennis courts, and a full-service spa. Bonita National is known for its stunning homes, beautiful landscapes, and its convenient location near the beaches of Southwest Florida, shopping, and dining options.",
    german: "Bonita National Golf and Country Club in Bonita Springs, Florida, eine wunderschöne Wohnanlage, ist um ein Naturschutzgebiet herum angelegt und bietet eine Vielzahl von Annehmlichkeiten, darunter einen Championship-Golfplatz, ein Clubhaus, einen Pool im Resort-Stil, ein Fitnesscenter, Tennisplätze und ein Spa mit umfassendem Service. Bonita National ist bekannt für seine atemberaubenden Häuser, wunderschönen Landschaften und seine günstige Lage in der Nähe der Strände von Südwestflorida, Einkaufsmöglichkeiten und Restaurants.",
    charts: [
      { kicker: "Monthly Trend", title: "New Listings", src: "https://bonitaestero.stats.showingtime.com/infoserv/s-v1/cUGs-wDr?w=438&h=329", note: "Track listing activity as new Bonita National properties come to market." },
      { kicker: "Monthly Trend", title: "Closed Sales", src: "https://bonitaestero.stats.showingtime.com/infoserv/s-v1/cUGa-Sat?w=438&h=329", note: "See how closed transaction volume has moved over time." },
      { kicker: "Current Inventory", title: "Homes for Sale", src: "https://bonitaestero.stats.showingtime.com/infoserv/s-v1/cUGL-u7x?w=901&h=676", note: "A quick visual snapshot of active Bonita National inventory." },
    ],
  },
};

function humanize(slug: string) {
  return slug.split("-").map((word) => word === "fl" ? "FL" : word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
}

function listingPage(slug: string) {
  return slug.includes("homes-for-sale") || slug.endsWith("-homes") || slug.includes("listings") || ["quick-search", "advanced-search", "map-search", "foreclosure-search", "commercial-search", "open-houses-page", "sold-listings", "active-listings"].includes(slug);
}

function listingDefaults(slug: string) {
  const location = locations.find((item) => slug.includes(item.slug))?.name || (slug.includes("sanibel") ? "Sanibel Island" : slug.includes("captiva") ? "Captiva Island" : slug.includes("pelican-landing") ? "Pelican Landing" : slug.includes("the-colony") ? "The Colony" : slug.includes("bonita-bay") ? "Bonita Bay" : slug.includes("wildblue") ? "WildBlue" : slug.includes("rivercreek") ? "RiverCreek" : slug.includes("shadow-wood") ? "Shadow Wood" : slug.includes("miromar-lakes") ? "Miromar Lakes" : slug.includes("esplanade") ? "Esplanade" : slug.includes("bonita-national") ? "Bonita National" : slug.includes("valencia-bonita") ? "Valencia Bonita" : "");
  let minPrice = "";
  let maxPrice = "";
  if (slug.includes("under-350000")) maxPrice = "350000";
  else if (slug.includes("350000-to-500000")) { minPrice = "350000"; maxPrice = "500000"; }
  else if (slug.includes("500000-to-750000")) { minPrice = "500000"; maxPrice = "750000"; }
  else if (slug.includes("750000-to-1000000")) { minPrice = "750000"; maxPrice = "1000000"; }
  else if (slug.includes("1000000-to-1500000")) { minPrice = "1000000"; maxPrice = "1500000"; }
  else if (slug.includes("1500000-to-2500000")) { minPrice = "1500000"; maxPrice = "2500000"; }
  else if (slug.startsWith("luxury")) minPrice = "2500000";
  const propertyType = slug.includes("commercial") ? "Commercial" : "";
  const title = slug === "quick-search" ? "Quick Search" : slug === "advanced-search" ? "Advanced Search" : slug === "map-search" ? "Map Search" : humanize(slug).replace("Fl", "FL");
  return { location, minPrice, maxPrice, propertyType, title };
}

export function generateStaticParams() {
  return legacySlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts[slug];
  const guide = areaGuides[slug];
  if (slug === "my-blog") return pageMetadata(
    "/my-blog", "Blog & Monthly Newsletter | Focus Group",
    "Read Southwest Florida market updates, monthly newsletters and stories from Ursula Weinkauff and the Focus Group.",
  );
  if (slug === "about-us") return pageMetadata(
    "/about-us", "About Ursula Weinkauff | Southwest Florida REALTOR®",
    "Meet Ursula Weinkauff, a German-American broker associate serving Southwest Florida since 1996. Real estate guidance in English and German.",
  );
  if (slug === "sold-listings") return pageMetadata(
    "/sold-listings", "Ursula Weinkauff’s Past Real Estate Work | Southwest Florida",
    "See selected past transactions and an original property feature from Ursula Weinkauff, broker associate at Focus Group by Local Real Estate.",
  );
  if (["home-page", "welcome", "our-agents", "our-office-listings", "our-office-listings-1"].includes(slug)) {
    return { robots: { index: false, follow: true } };
  }
  const title = post?.title || (guide ? `${guide.name} Community Guide` : humanize(slug));
  return pageMetadata(`/${slug}`, `${title} | Ursula Weinkauff`, post?.description || guide?.seo ||
    `${title} with Focus Group by Local Real Estate, serving buyers and sellers in Southwest Florida.`);
}

const teamMembers = [
  {
    name: "Ursula Weinkauff",
    mlsId: "633942",
    role: "Broker Associate | Realtor®",
    phone: "2392972777",
    image: "/assets/ursula.jpg",
    bio: "Ursula has guided buyers, sellers and investors across Southwest Florida since 1996, pairing bilingual service with deep local knowledge and a trusted professional network.",
  },
  {
    name: "Kristin Boyle",
    mlsId: "B3512909",
    role: "Realtor® | GRI",
    phone: "5053162306",
    image: "/assets/kristin.jpeg",
    bio: "Kristin brings a client-first approach to Southwest Florida real estate, helping buyers and sellers stay informed and confident from the first conversation through closing.",
  },
  {
    name: "Gunnar Ketzler",
    mlsId: "B3233500",
    role: "Sales Professional | Realtor®",
    phone: "2392689906",
    image: "/assets/gunnar.jpg",
    bio: "Gunnar supports buyers and sellers with responsive communication, local market awareness and practical guidance throughout the real estate process.",
  },
  {
    name: "Pat Dimitroff",
    mlsId: "B3407388",
    role: "Realtor®",
    phone: "",
    image: "/assets/pat.jpg",
    bio: "Pat works closely with clients to understand their goals and provide attentive, straightforward support while they buy or sell in Southwest Florida.",
  },
];

function TeamGrid() {
  return (
    <div className="team-grid">
      {teamMembers.map((member) => (
        <article className="team-card" key={member.name}>
          <img src={sitePath(member.image)} alt={`${member.name} headshot`} />
          <div className="team-card-body">
            <div className="eyebrow">Team Member</div>
            <h2>{member.name}</h2>
            <p className="team-role">{member.role}</p>
            <p className="team-bio">{member.bio}</p>
            <div className="team-actions">
              {member.phone && <a href={`tel:${member.phone}`}>Call</a>}
              <a href={sitePath("/contact-us")}>Email</a>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

function TeamPage({ profile = false }: { profile?: boolean }) {
  return <PageShell title={profile ? "Contact Ursula" : "Meet the Team"} fullWidth>
    {profile && <RestoredSection slug="meet-our-team" />}
    <TeamGrid />
  </PageShell>;
}

function TeamListingsPage({ activeOnly = false }: { activeOnly?: boolean }) {
  const title = activeOnly ? "Active Listings" : "Team Listings";
  return (
    <div className="site-page">
      <SiteHeader />
      <main id="main-content" className="site-width search-page team-listings-page">
        <IdxSearch title={title} listingAgents={teamMembers.map(member => member.mlsId).join(",")} includePending={!activeOnly} />
        <section className="team-listings-bios" aria-labelledby="team-listings-team">
          <header className="section-heading">
            <div>
              <div className="eyebrow">Local guidance</div>
              <h2 id="team-listings-team">Meet the team behind the listings</h2>
            </div>
            <p>Get to know the local professionals ready to guide your next Southwest Florida move.</p>
          </header>
          <TeamGrid />
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

function AboutPage() {
  const services = [
    ["01", "Residential Single Family", "Our residential services connect buyers with sellers every day with professionalism and total dedication to our clients."],
    ["02", "Condominiums", "Our team understands the financing, association and ownership considerations that make the condominium market unique."],
    ["03", "Multi-family", "We help investors evaluate rental properties with careful return, valuation and market analysis."],
    ["04", "Commercial", "We collaborate with commercial property specialists for office, retail, restaurant and investment property needs."],
    ["05", "Vacant Land", "Land requires a clear understanding of use, location and potential. We help buyers and sellers see the full opportunity."],
  ];

  return (
    <PageShell title="About Ursula Weinkauff" fullWidth>
      <SearchData kind="profile" />
      <div className="about-showcase">
        <section className="about-intro">
          <div className="about-intro-copy">
            <div className="eyebrow light">Local roots. Global perspective.</div>
            <h2>Experience that makes every move feel more personal.</h2>
            <p className="about-lead">Ursula Weinkauff is a German-American broker associate with Focus Group by Local Real Estate. She has served buyers, sellers and investors in Southwest Florida since 1996, in English and German.</p>
            <p>Her longevity comes from local expertise, attentive service and the repeat and referral business of clients who value clear guidance. Ursula and her team work across all price ranges and property types throughout Bonita Springs, Estero, Naples, Fort Myers, Fort Myers Beach, Sanibel, Captiva and Cape Coral.</p>
            <div className="about-actions">
              <a className="button coral" href={sitePath("/contact-us")}>Start a Conversation</a>
              <a className="about-text-link" lang="de" hrefLang="de" href={sitePath("/de/immobilien-in-florida")}>Beratung auf Deutsch <span aria-hidden="true">→</span></a>
            </div>
          </div>
          <div className="about-portrait">
            <div className="about-portrait-frame">
              <img src={sitePath("/assets/ursula.jpg")} alt="Ursula Weinkauff" />
            </div>
            <div className="about-experience"><strong>Since 1996</strong><span>Serving Southwest Florida</span></div>
          </div>
        </section>

        <section className="about-values" aria-label="What sets Focus Group apart">
          <article><span>01</span><h3>Local Expertise</h3><p>Neighborhood-level knowledge across Southwest Florida&apos;s coastal and inland communities.</p></article>
          <article><span>02</span><h3>Personal Guidance</h3><p>Responsive, thoughtful support shaped around each client&apos;s goals and timeline.</p></article>
          <article><span>03</span><h3>Trusted Network</h3><p>Connections with experienced local professionals who help keep every move on track.</p></article>
        </section>

        <section className="about-services-section">
          <header className="section-heading">
            <div><div className="eyebrow">How we help</div><h2>One team. Every property type.</h2></div>
            <p>Focused representation for buyers, sellers and investors at every stage of the real estate journey.</p>
          </header>
          <div className="about-service-list">
            {services.map(([number, title, description]) => (
              <article key={number}><span>{number}</span><div><h3>{title}</h3><p>{description}</p></div></article>
            ))}
          </div>
        </section>

        <section className="about-services-section legacy-about" aria-labelledby="about-experience">
          <h2 id="about-experience">Our experience in Southwest Florida</h2>
          <RestoredSection slug="about-us" />
        </section>

        <section className="guide-answers">
          <h2>Past work and client experiences</h2>
          <ul className="guide-links">
            <li><a href={sitePath("/sold-listings")}>Past transactions and property features</a></li>
            <li><a href={sitePath("/sell-with-ursula")}>Sell with Ursula</a></li>
            <li><a href={sitePath("/testimonials-page")}>Client testimonials</a></li>
            <li><a href={sitePath("/international-buyers")}>Guide for international buyers</a></li>
            <li><a href={agentProfile}>Ursula’s Realtor.com® profile</a></li>
          </ul>
        </section>
        <section className="about-cta">
          <div><div className="eyebrow light">Your next move</div><h2>Let&apos;s make it a confident one.</h2></div>
          <div><p>Call <a href="tel:2392972777">239-297-2777</a> or tell us what you are looking for.</p><a className="button white" href={sitePath("/contact-us")}>Contact Ursula</a></div>
        </section>
      </div>
    </PageShell>
  );
}

function TestimonialsPage() {
  return <PageShell title="Testimonials"><div className="testimonials-page">{testimonials.map((item) => <blockquote key={item.name}><p>“{item.quote}”</p><cite>{item.name}</cite></blockquote>)}</div></PageShell>;
}

const communityBuyerNotes: Record<string, { note: string; sourceName: string; sourceUrl: string }> = {
  "Pelican Landing": {
    note: "Ask which master and neighborhood associations serve the address and whether the amenities you want are included. For a condo, ask for the association budget, reserve information and any planned assessments.",
    sourceName: "Pelican Landing Community Association",
    sourceUrl: "https://www.pelicanlanding.com/",
  },
  "The Colony": {
    note: "Confirm which amenities come with the home and which require separate club membership. If you plan to rent the property, ask for the building’s approval requirements, rental limits and minimum lease length.",
    sourceName: "The Colony Foundation",
    sourceUrl: "https://www.thecolonyfoundation.com/about",
  },
  "Bonita Bay": {
    note: "Buying within the gates brings membership in the Community Association, which maintains the private beach park and other common amenities. Bonita Bay Club is a private club. Before comparing homes, ask for the master and neighborhood assessments and request current club membership information if you want to join.",
    sourceName: "Bonita Bay Community Association",
    sourceUrl: "https://www.bonitabayresidents.com/community-association",
  },
  "Bonita National": {
    note: "Ask whether the specific property is deeded with golf or social membership and request current dues and transfer costs in writing. For a condo, ask for the building budget, insurance information and planned assessments as well.",
    sourceName: "Bonita National Golf & Country Club",
    sourceUrl: "https://www.bonitanationalgolfcc.com/",
  },
};

function AreaGuide({ guide }: { guide: AreaGuideData }) {
  const buyerNotes = communityBuyerNotes[guide.name];
  return (
    <div className="site-page">
      <SiteHeader />
      <div className="site-width page-grid area-info-layout">
        <ProfileAside />
        <main id="main-content" className="page-main area-info-main">
          <section className="area-info" aria-label={`${guide.name} overview and market statistics`}>
            <header className="area-info-heading">
              <span className="area-info-eyebrow">Area Guide</span>
              <h1 className="area-info-title">{guide.name} <em>Overview</em></h1>
              <p className="area-info-seo">A community guide from <a href={sitePath("/about-us")}>Ursula Weinkauff</a>, Southwest Florida broker associate.</p>
              {guide.listingsSlug && <a className="button dark" href={sitePath(`/${guide.listingsSlug}`)}>See homes for sale in {guide.name}</a>}
              <div className="area-info-facts">
                {guide.facts.map((fact) => <span key={fact}>{fact}</span>)}
              </div>
            </header>

            <div className="area-info-stack">
              <article className="area-info-panel-wrap">
                <div className="area-info-panel">
                  <div className="area-info-panel-label"><span aria-hidden="true">🇺🇸 🇬🇧</span> English</div>
                  <p>{guide.english}</p>
                </div>
              </article>

              <article className="area-info-panel-wrap">
                <div className="area-info-panel area-info-panel-german">
                  <div className="area-info-panel-label"><span aria-hidden="true">🇩🇪</span> German</div>
                  <p lang="de">{guide.german}</p>
                </div>
              </article>

              {buyerNotes && <section className="guide-answers">
                <h2>What to ask before choosing a property</h2>
                <p>{buyerNotes.note}</p>
                <ul className="guide-links">
                  {guide.listingsSlug && <li><a href={sitePath(`/${guide.listingsSlug}`)}>Browse current {guide.name} listings</a></li>}
                  <li><a href={buyerNotes.sourceUrl}>{buyerNotes.sourceName}</a></li>
                  {["Pelican Landing", "The Colony"].includes(guide.name) && <li><a href={sitePath("/pelican-landing-vs-the-colony")}>Compare Pelican Landing and The Colony</a></li>}
                  <li><a href={sitePath("/bonita-springs-estero-market-update")}>Bonita Springs–Estero market update</a></li>
                  <li><a href={sitePath("/sold-listings")}>See Ursula’s past Southwest Florida transactions</a></li>
                </ul>
                <p><a href={sitePath("/contact-us")}>Ask Ursula about a home or request a showing</a></p>
                <p lang="de"><a href={sitePath("/de/immobilien-in-florida")}>Auf Deutsch beraten lassen</a> · Ursula hilft Ihnen gerne bei Fragen zum Kauf und zur Besichtigung.</p>
              </section>}

              <div className="area-info-subheading">
                <span>Market Snapshot</span>
                <h2>{guide.name} <em>Stats</em></h2>
              </div>

              <div className="area-info-stats">
                {guide.charts.map((chart, index) => (
                  <article className={`area-stat${index === 2 ? " area-stat-wide" : ""}`} key={chart.src}>
                    <div className="area-stat-card">
                      <header className="area-stat-head">
                        <span>{chart.kicker}</span>
                        <h3>{chart.title}</h3>
                      </header>
                      <AreaChart src={chart.src} title={`${guide.name} ${chart.title}`} />
                      <p className="area-stat-note">{chart.note}</p>
                    </div>
                  </article>
                ))}
              </div>

            </div>
          </section>
        </main>
      </div>
      <SiteFooter />
    </div>
  );
}

function BuyerSellerInfo() {
  const groups = [...new Set(Object.values(legacyTopics).map((topic) => topic.group))];
  return <PageShell title="Buyer / Seller Info">
    <p className="lead">Guidance for buying, selling, financing and closing on a home.</p>
    <div className="resource-grid">
      {groups.map((group) => <article key={group}>
        <h2>{group}</h2>
        <ul>{Object.entries(legacyTopics).filter(([, topic]) => topic.group === group).map(([href, topic]) =>
          <li key={href}><a href={sitePath(href.replace(/\/$/, ""))}>{topic.title}</a></li>)}</ul>
      </article>)}
    </div>
  </PageShell>;
}

function formatPostDate(date: string) {
  return new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date));
}

function BlogIndex({ news = false }: { news?: boolean }) {
  return <PageShell title={news ? "Real Estate News" : "Blog & Monthly Newsletter"} fullWidth>
    {!news && <PublishedPosts />}
    {!news && <section id="newsletter" className="newsletter-archive" aria-label="Monthly newsletter">
      {updates.map(update => <article key={update.href}>
        <time dateTime={update.month}>{update.label}</time>
        <div>
          <h2><a href={sitePath(update.href)}>{update.title} →</a></h2>
          <p>{update.summary}</p>
        </div>
      </article>)}
    </section>}
    {!news && <h2>From the blog</h2>}
    {news && <p><a href="https://www.nar.realtor/newsroom">Latest news from the National Association of REALTORS® →</a></p>}
    <div className="blog-grid">{Object.entries(blogPosts).map(([slug, post]) => <article className="blog-card" key={slug}>
      {post.image && <a href={sitePath(`/${slug}`)} aria-label={post.title}><img className="blog-image" src={sitePath(post.image)} alt="" loading="lazy" /></a>}
      <time dateTime={post.date}>{formatPostDate(post.date)}</time>
      <h2><a href={sitePath(`/${slug}`)}>{post.title}</a></h2>
      <p>{post.description}</p>
    </article>)}</div>
  </PageShell>;
}

function BlogArticle({ post }: { post: (typeof blogPosts)[string] }) {
  const bodyIncludesImage = post.image && post.body.includes(post.image);
  return <PageShell title={post.title} eyebrow={formatPostDate(post.date)}>
    <p>By <a href={sitePath("/about-us")}>{post.author}</a></p>
    {post.image && !bodyIncludesImage && <img className="legacy-article-image" src={sitePath(post.image)} alt="" />}
    <LegacyContent html={post.body} />
    <p><a href={sitePath("/my-blog")}>More from the Focus Group blog →</a></p>
  </PageShell>;
}

const selectedSales = [
  {
    address: "21548 Cascina Drive, Estero",
    description: "Ursula and Kristin Boyle are credited as co-listing agents for this Villa Palmeras home, which closed in August 2025.",
    source: "https://www.redfin.com/FL/Estero/21548-Cascina-Dr-33928/home/67706045",
    sourceName: "Redfin listing and sale history",
  },
  {
    address: "24893 Valdez Court, Bonita Springs",
    description: "Public transaction history credits Ursula as the seller’s agent when the home closed in April 2024 and as the buyer’s agent when it sold again in September 2025.",
    source: "https://www.homes.com/property/24893-valdez-ct-bonita-springs-fl/w2ser29y2smqg/",
    sourceName: "Homes.com transaction history",
  },
  {
    address: "23540 Via Veneto Boulevard, Unit 204, Bonita Springs",
    description: "This condo appears in Ursula’s reported transaction history. The property record shows a December 2025 closing.",
    source: "https://www.edinarealty.com/homes-for-sale/23540-via-via-veneto-boulevard-204-bonita-springs-fl-34134-225079056",
    sourceName: "Brokerage property record",
  },
];

function PastWork() {
  const feature = "/21530-strada-nuova-cir-215-estero-fl-33928-700000";
  return <PageShell title="Ursula Weinkauff’s Past Real Estate Work" fullWidth>
    <p className="lead">Selected transactions in Bonita Springs and Estero, plus a look back at a property Ursula featured in Genova.</p>
    <h2>Selected past transactions</h2>
    <div className="resource-grid">
      {selectedSales.map((sale) => (
        <article key={sale.address}>
          <h3>{sale.address}</h3>
          <p>{sale.description}</p>
          <a href={sale.source}>{sale.sourceName} →</a>
        </article>
      ))}
    </div>
    <p><a className="text-link" href={agentProfile}>View reported sales on Ursula’s Realtor.com® profile →</a></p>
    <section className="guide-answers">
      <h2>From the property archive</h2>
      <img className="legacy-article-image" src={sitePath("/assets/legacy/21530-listing-photo.webp")} alt="21530 Strada Nuova Circle in Genova, Estero" loading="lazy" />
      <p><a className="text-link" href={sitePath(feature)}>Read Ursula’s 2023 feature on 21530 Strada Nuova Circle →</a></p>
    </section>
    <a className="button dark" href={sitePath("/sell-with-ursula")}>See how Ursula can help sell your property</a>
  </PageShell>;
}

export default async function RoutePage({ params }: RouteProps) {
  const { slug } = await params;
  if (slug === "home-page" || slug === "welcome") return <StaticAlias href="/" label="Focus Group home" />;
  if (slug === "documents") return <PageShell title="Documents"><p>Contact Ursula to request property documents, disclosures, or buyer and seller resources.</p><a className="button dark" href={sitePath("/contact-us")}>Request a document</a></PageShell>;
  if (slug === "sold-listings") return <PastWork />;
  if (slug === "office-sold-listings") return <PageShell title={humanize(slug)}><p>Contact Ursula for past sales and comparable properties in Southwest Florida.</p><a className="button dark" href={sitePath("/free-market-analysis")}>Request a market analysis</a></PageShell>;
  if (["office-listings", "our-office-listings", "our-office-listings-1", "active-listings"].includes(slug)) {
    return <TeamListingsPage activeOnly={slug === "active-listings"} />;
  }
  if (listingPage(slug)) {
    const defaults = listingDefaults(slug);
    return <div className="site-page"><SiteHeader /><main className="site-width search-page"><IdxSearch title={defaults.title} defaultLocation={defaults.location} defaultMinPrice={defaults.minPrice} defaultMaxPrice={defaults.maxPrice} openHouses={slug === "open-houses-page"} foreclosure={slug === "foreclosure-search"} defaultPropertyType={defaults.propertyType} /><RestoredSection slug={slug} /></main><SiteFooter /></div>;
  }
  if (slug === "about-us") return <AboutPage />;
  if (["meet-the-team", "meet-our-team", "our-agents"].includes(slug)) return <TeamPage profile={slug === "meet-our-team"} />;
  if (slug === "testimonials-page") return <TestimonialsPage />;
  if (areaGuides[slug]) return <AreaGuide guide={areaGuides[slug]} />;
  if (slug === "contact-us") return <PageShell title="Contact Ursula">
    <p className="lead">Tell us how we can help. Ursula and the team will follow up personally.</p>
    <div className="contact-details"><a href="tel:2392972777">239-297-2777</a><a href="mailto:Ursula@Focus-RealEstate.com">Ursula@Focus-RealEstate.com</a></div>
    <h2>Bonita Springs office</h2>
    <p>24821 S. Tamiami Trail, Suite 2<br />Bonita Springs, FL 34134</p>
    <ContactForm />
  </PageShell>;
  if (slug === "dream-home-finder") return <PageShell title="Dream Home Finder"><p className="lead">Tell us what you are looking for and we will help you find the right Southwest Florida property.</p><ContactForm kind="dream" /></PageShell>;
  if (slug === "free-market-analysis") return <PageShell title="FREE Market Analysis"><p className="lead">Want to know what your home is worth? Share a few details and we will prepare a local market analysis.</p><ContactForm kind="valuation" /></PageShell>;
  if (slug === "buyerseller-info") return <BuyerSellerInfo />;
  if (slug === "mortgage-rates") return <PageShell title="Mortgage Rates"><p className="lead">Mortgage rates vary by loan program, credit profile, down payment and market conditions.</p><div className="callout"><h2>Get a personalized quote</h2><p>For current rate and financing options, speak with a qualified mortgage professional. We can introduce trusted local lenders familiar with Southwest Florida transactions.</p><a className="button dark" href={sitePath("/contact-us")}>Ask for a lender introduction</a></div></PageShell>;
  if (slug === "welcome-to-southwest-florida") return <PageShell title="Welcome to Southwest Florida"><p className="lead">Sun, water, recreation and welcoming communities make Southwest Florida an exceptional place to call home.</p><div className="resource-grid"><article><h2>Coastal Living</h2><p>Explore Gulf beaches, boating, waterfront neighborhoods and island communities.</p></article><article><h2>Golf & Recreation</h2><p>Choose from private clubs, public courses, nature preserves and miles of trails.</p></article><article><h2>Connected Communities</h2><p>Enjoy dining, arts, shopping and easy access to Southwest Florida International Airport.</p></article></div></PageShell>;
  if (slug === "real-estate-news" || slug === "my-blog") return <BlogIndex news={slug === "real-estate-news"} />;
  if (blogPosts[slug]) return <BlogArticle post={blogPosts[slug]} />;
  return <PageShell title={humanize(slug)}><p className="lead">This page has moved into the new Focus Group website experience while keeping its original address.</p><p>Use the navigation above to explore Southwest Florida listings, communities and resources, or contact the team for direct assistance.</p><a className="button dark" href={sitePath("/contact-us")}>Contact Us</a></PageShell>;
}
