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

export function StaticAlias({ href, label }: { href: string; label: string }) {
  const destination = sitePath(href);
  return <PageShell title={label} fullWidth>
    <meta httpEquiv="refresh" content={`0;url=${destination}`} />
    <p><a className="button dark" href={destination}>{label}</a></p>
  </PageShell>;
}
