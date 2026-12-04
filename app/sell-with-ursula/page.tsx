import { ContactForm, PageShell } from "../components";
import { pageMetadata } from "../search-metadata";
import { sitePath } from "../site-path";

export const metadata = pageMetadata(
  "/sell-with-ursula",
  "Sell Your Southwest Florida Home with Ursula Weinkauff",
  "Ask Ursula Weinkauff for a pricing and marketing plan for your home in Bonita Springs, Estero, Naples or Fort Myers. Service in English and German.",
);

const steps = [
  ["Price it with local comparables", "Start with recent sales and current competition in your neighborhood or building. Review the property’s condition, improvements and association details before setting an asking price."],
  ["Give buyers the information they need", "Plan photography and a listing presentation that explains what makes the property worth seeing. A dedicated property website can put photos, features and the inquiry form in one shareable link."],
  ["Review offers and keep the sale moving", "Compare price, financing, terms and timing. Ursula can help you track contingencies and coordinate with the buyer’s agent, inspectors and closing team."],
];

export default function SellWithUrsulaPage() {
  return <PageShell title="Sell your home with Ursula Weinkauff" fullWidth>
    <div className="seller-intro">
      <div>
        <p className="lead">Selling in Bonita Springs, Estero, Naples or Fort Myers? Ursula will help you understand what comparable homes have sold for, what buyers are seeing today, and how to present your property.</p>
        <p>Ursula has worked in Southwest Florida real estate since 1996 and can guide you in English or German.</p>
        <a className="button dark" href="#pricing-plan">Request a pricing and marketing plan</a>
      </div>
      <img src={sitePath("/assets/ursula.jpg")} alt="Ursula Weinkauff, broker associate" width={240} />
    </div>

    <section className="guide-answers" aria-labelledby="seller-process">
      <h2 id="seller-process">How Ursula can help you sell</h2>
      <div className="resource-grid">
        {steps.map(([heading, description]) => <article key={heading}><h3>{heading}</h3><p>{description}</p></article>)}
      </div>
    </section>

    <section className="guide-answers" aria-labelledby="seller-examples">
      <h2 id="seller-examples">See how your property can be presented</h2>
      <div className="resource-grid resource-grid-pair">
        <article>
          <h3>A website dedicated to one home</h3>
          <p>See how a buyer can browse photos, read the property details, and get in touch from one page.</p>
          <a href="https://sneak-idx-worker.bonitaspringsrealtors.workers.dev/property/ursula-weinkauff/24970-goldcrest-drive">See the Goldcrest Drive property website →</a>
        </article>
        <article>
          <h3>Past work in Bonita Springs and Estero</h3>
          <p>See selected closings and read Ursula’s original feature on a courtyard residence at Genova.</p>
          <a href={sitePath("/sold-listings")}>Explore Ursula’s past transactions →</a>
        </article>
      </div>
    </section>

    <section id="pricing-plan" className="guide-answers" aria-labelledby="pricing-plan-heading">
      <h2 id="pricing-plan-heading">Request a pricing and marketing plan</h2>
      <p>Tell Ursula where your property is, what you’ve improved, and when you’d like to sell.</p>
      <ContactForm kind="valuation" />
    </section>
  </PageShell>;
}
