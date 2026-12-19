import { PageShell } from "./components";
import content from "./legacy-content.json";
import { sitePath } from "./site-path";

export const legacyBlogPosts: Record<string, (typeof content.posts)[keyof typeof content.posts]> = content.posts;
export const legacyTopics: Record<string, { title: string; group: string }> = content.topics;

export function LegacyContent({ html }: { html: string }) {
  // The migration kept only formatting, safe hyperlinks, and locally hosted images.
  const markup = html.replace(/\b(href|src)="(\/(?!\/)[^"]*)"/g, (_, attribute, path) => {
    return `${attribute}="${sitePath(path)}"`;
  });
  return <div className="legacy-content" dangerouslySetInnerHTML={{ __html: markup }} />;
}

export function RestoredSection({ slug }: { slug: string }) {
  const html = (content.sections as Record<string, string | undefined>)[slug];
  return html ? <LegacyContent html={html} /> : null;
}

// Keep public filters that the IDX embed reads from the host URL. Legacy
// account, tracking, and other parameters have no meaning in this search.
const forwardSearchFilters = `
  (() => {
    const destination = new URL(document.currentScript.dataset.searchDestination, window.location.origin);
    const filters = [
      "q", "location", "subdivision", "city", "county", "zip", "postalCode",
      "price", "minPrice", "min_price", "maxPrice", "max_price",
      "beds", "bed", "baths", "bath", "propertyType", "openHouses", "open_houses"
    ];
    for (const [name, value] of new URLSearchParams(window.location.search)) {
      if (filters.includes(name) && !destination.searchParams.has(name)) {
        destination.searchParams.set(name, value);
      }
    }
    window.location.replace(destination.href);
  })();
`;

export function StaticAlias({ href, label, keepSearchFilters = false }: {
  href: string;
  label: string;
  keepSearchFilters?: boolean;
}) {
  const destination = sitePath(href);
  return <PageShell title={label} fullWidth>
    {keepSearchFilters ? (
      <>
        <script data-search-destination={destination} dangerouslySetInnerHTML={{ __html: forwardSearchFilters }} />
        <noscript><meta httpEquiv="refresh" content={`0;url=${destination}`} /></noscript>
      </>
    ) : <meta httpEquiv="refresh" content={`0;url=${destination}`} />}
    <p><a className="button dark" href={destination}>{label}</a></p>
  </PageShell>;
}
