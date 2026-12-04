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

export default function Home() {
  return (
    <div className="home-page">
      <SearchData kind="home" />
      <SiteHeader />
      <main id="main-content">
        <section className="home-masthead site-width" aria-labelledby="home-title">
          <div className="masthead-copy">
            <h1 id="home-title">Southwest Florida real estate</h1>
            <p className="masthead-agent">with Ursula Weinkauff</p>
            <p>Trusted guidance for buying and selling homes from Bonita Springs to Naples, Fort Myers and the islands.</p>
            <div className="masthead-actions">
              <a className="button dark" href="#property-search">Search Homes</a>
              <a className="button outline dark-outline" href={sitePath("/sell-with-ursula")}>Sell with Ursula</a>
            </div>
          </div>
          <img className="masthead-photo" src={sitePath("/assets/hero-southwest-florida.jpg")} alt="Palm trees surrounding a Southwest Florida home" fetchPriority="high" />
        </section>

        <section className="search-weather site-width" id="property-search" aria-label="Property search and local weather">
          <IdxQuickSearch />
          <WeatherStrip />
        </section>

        <section className="featured-section">
          <div className="site-width">
            <div className="section-heading">
              <h2>Featured Listings</h2>
              <a className="button outline dark-outline" href={sitePath("/office-listings")}>View More</a>
            </div>
            <IdxSearch title="Featured Listings" showHeading={false} grid pinAgents="633942, B3512909" />
            <p className="featured-account">Save your favorite homes and get updates when new listings match your search. <a href={sitePath("/account")}>Open your buyer account</a></p>
          </div>
        </section>

        <section className="intro-section site-width">
          <article className="intro-story">
            <div className="eyebrow">Meet</div>
            <h2>Ursula Weinkauff</h2>
            <div className="story-layout">
              <div className="portrait-frame home-portrait"><img src={sitePath("/assets/ursula.jpg")} alt="Portrait of Ursula Weinkauff" loading="lazy" /></div>
              <div>
                <p>Ursula and her team have served Southwest Florida since 1996. She guides buyers and sellers in English and German and connects them with local professionals throughout the process.</p>
                <a className="text-link" href={sitePath("/about-us")}>Learn more about Ursula and her team</a>
                <p className="international-links"><a href={sitePath("/international-buyers")}>Buying from abroad?</a> <span aria-hidden="true">·</span> <a lang="de" hrefLang="de" href={sitePath("/de/immobilien-in-florida")}>Beratung auf Deutsch</a></p>
              </div>
            </div>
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

        <section className="community-section" id="communities">
          <div className="site-width">
            <div className="section-heading"><h2>Discover Southwest Florida</h2><p>Choose an area, then narrow the search by price.</p></div>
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

        <section className="site-width guide-answers" aria-label="Local real estate resources">
          <div className="resource-grid resource-grid-pair">
            <article><h2>Selling your home?</h2><p>See how Ursula prices and presents a property, and ask for a plan for yours.</p><a href={sitePath("/sell-with-ursula")}>Sell with Ursula</a></article>
            <article><h2>Bonita Springs and Estero market update</h2><p>See the latest figures covered in our local report and what to look at before you buy or sell.</p><a href={sitePath("/bonita-springs-estero-market-update")}>Read the market update</a></article>
          </div>
        </section>

        <section className="consultation-cta">
          <div className="site-width"><h2>Contact us for a free consultation.</h2><a className="button white" href={sitePath("/contact-us")}>Contact Ursula</a></div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
