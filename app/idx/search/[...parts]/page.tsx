import { StaticAlias } from "../../../legacy-content";

export const dynamicParams = false;

const searchAliases = [
  { parts: ["properties"], href: "/quick-search", label: "Search homes for sale" },
  { parts: ["homes-for-sale", "any"], href: "/quick-search", label: "Search homes for sale" },
  { parts: ["homes-for-sale", "default_cz"], href: "/map-search", label: "Open map search" },
  { parts: ["homes-for-sale", "any", "any+_open"], href: "/open-houses-page", label: "Find open houses" },
];

export function generateStaticParams() {
  return searchAliases.map(({ parts }) => ({ parts }));
}

export default async function LegacyIdxSearch({ params }: { params: Promise<{ parts: string[] }> }) {
  const { parts } = await params;
  const search = searchAliases.find((entry) =>
    entry.parts.length === parts.length &&
    entry.parts.every((part, index) => part === parts[index] || encodeURIComponent(part) === parts[index]),
  ) ?? searchAliases[0];
  return <StaticAlias href={search.href} label={search.label} keepSearchFilters />;
}
