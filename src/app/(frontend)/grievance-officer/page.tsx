import { LegalPage, legalMetadata } from "@/components/LegalPage";

export const revalidate = 86400; // Once a day; publishing in the CMS refreshes pages at once (afterChange hook).
export const generateMetadata = () => legalMetadata("grievance-officer");

export default function Page() {
  return <LegalPage slug="grievance-officer" />;
}
