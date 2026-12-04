import { PageShell } from "../components";
import { pageMetadata } from "../search-metadata";
import { sitePath } from "../site-path";

const title = "Bonita Springs and Estero real estate market update";
const source = "https://coconutcoastrealtors.org/october-2026-southwest-florida-market-stats-days-on-market-plunge-24-inventory-tightens-single-family-holds-firm/";

export const metadata = pageMetadata(
  "/bonita-springs-estero-market-update",
  `${title} | Ursula Weinkauff`,
  "October 2026 housing data for the Bonita Springs–Estero area, including sale prices, inventory, time on market and closed sales.",
);

const metrics = [
  { label: "Median sale price", value: "$525,500", change: "Up 1% from October 2025" },
  { label: "Closed sales", value: "217", change: "Down 1% from October 2025" },
  { label: "Average time to contract", value: "52 days" },
  { label: "Active inventory", value: "Down 20%", change: "Compared with October 2025" },
];

export default function MarketUpdatePage() {
  return <PageShell title={title} fullWidth>
    <article className="market-update">
      <p className="lead">In October 2026, Bonita Springs and Estero had fewer active listings than a year earlier, while the number of sales that closed was nearly unchanged.</p>
      <dl className="market-metrics">
        {metrics.map(({ label, value, change }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd><strong>{value}</strong>{change && <span>{change}</span>}</dd>
          </div>
        ))}
      </dl>
      <p className="market-source">Bonita Springs–Estero submarket · October 2026 · <a href={source}>Coconut Coast Organization of REALTORS® report</a></p>
      <div className="resource-grid resource-grid-pair">
        <article>
          <h2>If you’re buying</h2>
          <p>Look at current listings and recent closings for the same property type and neighborhood. For a condo, compare the association costs and assessments alongside the asking price.</p>
          <ul className="guide-links">
            <li><a href={sitePath("/homes-for-sale-in-bonita-springs-fl")}>Bonita Springs homes</a></li>
            <li><a href={sitePath("/homes-for-sale-in-estero-fl")}>Estero homes</a></li>
          </ul>
        </article>
        <article>
          <h2>If you’re selling</h2>
          <p>Start with comparable sales in your neighborhood or building. The area median reflects a mix of properties, so use the closest matches when setting a price.</p>
          <a href={sitePath("/sell-with-ursula")}>Ask Ursula for a pricing and marketing plan →</a>
        </article>
      </div>
    </article>
  </PageShell>;
}
