import { pageMetadata, SearchData } from "./search-metadata";
import { SiteFooter, SiteHeader } from "./components";
import { CommunityExplorer } from "./community-explorer";
import { TestimonialsCarousel, WeatherStrip } from "./home-widgets";
import { IdxQuickSearch, IdxSearch } from "./idx-search";
import { sitePath } from "./site-path";

export const metadata = pageMetadata(
  "/",
  "Ursula Weinkauff | Southwest Florida Real Estate",
  "Buy or sell a home in Bonita Springs, Estero, Naples or Fort Myers with Ursula Weinkauff. Live home search and local guidance in English and German.",
);

const actionCards = [
  { icon: "🔓", title: <>Unlock Your<br />Search</>, text: "Unlock the search interface so you can browse homes without restrictions or interruptions.", href: "/account" },
  { icon: "♥", title: <>Save Your<br />Favorites</>, text: "Save your favorite searches and listings for later. They’ll be waiting for you when you come back.", href: "/account" },
  { icon: "🔔", title: <>Get Email<br />Notifications</>, text: "Get notified when new homes are listed that match your search criteria.", href: "/account" },
];

export default function Home() {
  return (
    <div className="home-page">
      <SearchData kind="home" />
      <section className="hero">
        <div className="hero-video" aria-hidden="true">
          <iframe src="https://www.youtube.com/embed/NlKOKuraqH4?rel=0&controls=0&showinfo=0&autoplay=1&loop=1&playlist=NlKOKuraqH4&mute=1&playsinline=1&fs=0" title="Southwest Florida aerial video" allow="autoplay; encrypted-media" />
        </div>
        <div className="hero-shade" />
        <div className="hero-header"><SiteHeader overlay /></div>
        <div className="hero-copy site-width">
          <div className="eyebrow light">Southwest Florida Real Estate</div>
          <h1>Southwest Florida real estate<br />with Ursula Weinkauff</h1>
          <p>Trusted guidance for buying and selling homes from Bonita Springs to Naples, Fort Myers and the islands.</p>
        </div>
      </section>

      <main id="main-content">
        <section className="search-weather site-width">
          <IdxQuickSearch />
          <WeatherStrip />
        </section>

        <section className="intro-section site-width">
          <article className="intro-story">
            <div className="eyebrow">Meet</div>
            <h2>Ursula Weinkauff</h2>
            <div className="story-layout">
              <p>Ursula and her team of Global experts—including real estate professionals, attorneys, CPAs, title companies, lenders, mortgage brokers, home inspectors, contractors and others—have proudly served Southwest Florida since January 1996. The team specializes in Bonita Springs, Estero, Naples, Fort Myers, Fort Myers Beach, Sanibel, Captiva and Cape Coral.</p>
              <div className="portrait-frame home-portrait"><img src={sitePath("/assets/ursula.jpg")} alt="Portrait of Ursula Weinkauff" /></div>
            </div>
            <a className="text-link" href={sitePath("/about-us")}>Learn more about Ursula and her team →</a>
            <p><a className="text-link" href={sitePath("/international-buyers")}>Buying from abroad?</a> <span aria-hidden="true">·</span> <a className="text-link" lang="de" hrefLang="de" href={sitePath("/de/immobilien-in-florida")}>Beratung auf Deutsch</a></p>
          </article>
          <TestimonialsCarousel />
        </section>

        <section className="scroll-scene scroll-scene-coast" aria-label="Southwest Florida coastal lifestyle">
          <div className="scroll-scene-shade">
            <div className="scroll-scene-content site-width">
              <div className="eyebrow light">Live the coast</div>
              <h2>More than a home.<br />A Southwest Florida lifestyle.</h2>
              <a className="button white" href={sitePath("/homes-for-sale-in-bonita-springs-fl")}>Explore the Coast</a>
            </div>
          </div>
        </section>

        <section className="community-section">
          <div className="site-width">
            <div className="section-heading"><div><div className="eyebrow">Explore the coast</div><h2>Discover <em>SWFL</em></h2></div><p>Choose an area, then narrow the search by price.</p></div>
            <CommunityExplorer />
          </div>
        </section>

        <section className="scroll-scene scroll-scene-sunset" aria-label="Southwest Florida local real estate expertise">
          <div className="scroll-scene-shade">
            <div className="scroll-scene-content site-width align-right">
              <div className="eyebrow light">Rooted in Southwest Florida</div>
              <h2>Local knowledge.<br />Global connections.</h2>
              <a className="button white" href={sitePath("/about-us")}>Meet Ursula &amp; Her Team</a>
            </div>
          </div>
        </section>

        <section className="action-section site-width" aria-label="Property search account benefits">
          <div className="action-grid">
            {actionCards.map((card, index) => <a className={`action-card action-card-${index + 1}`} key={index} href={sitePath(card.href)}><span className="action-icon" aria-hidden="true">{card.icon}</span><h3>{card.title}</h3><p>{card.text}</p></a>)}
          </div>
        </section>

        <section className="featured-section">
          <div className="site-width">
            <div className="section-heading"><div><div className="eyebrow">Fresh on the market</div><h2>Featured Listings</h2></div><a className="button outline dark-outline" href={sitePath("/office-listings")}>View More</a></div>
            <IdxSearch title="Featured Listings" showHeading={false} grid pinAgents="633942, B3512909" />
          </div>
        </section>

        <section className="site-width guide-answers" aria-label="Local real estate resources">
          <div className="resource-grid resource-grid-pair">
            <article><h2>Selling your home?</h2><p>See how Ursula prices and presents a property, and ask for a plan for yours.</p><a href={sitePath("/sell-with-ursula")}>Sell with Ursula →</a></article>
            <article><h2>Bonita Springs and Estero market update</h2><p>See the latest figures covered in our local report and what to look at before you buy or sell.</p><a href={sitePath("/bonita-springs-estero-market-update")}>Read the market update →</a></article>
          </div>
        </section>

        <section className="consultation-cta">
          <div className="site-width"><div><div className="eyebrow light">Let’s talk</div><h2>Contact us for a free consultation.<br />No obligation. No catch.</h2></div><a className="button white" href={sitePath("/contact-us")}>Contact Us</a></div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
