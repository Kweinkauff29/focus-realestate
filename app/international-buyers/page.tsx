import { InternationalGuide, internationalMetadata } from "../international-guide";

export const metadata = internationalMetadata("en");

export default function InternationalBuyersPage() {
  return <InternationalGuide language="en" />;
}
