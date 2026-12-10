import { notFound, permanentRedirect, redirect } from "next/navigation";
import { getRedirect } from "@/lib/cms";

/**
 * Catch-all for addresses that match no page:
 * 1. redirects added in CMS → Settings → Redirects
 * 2. wrong letter case (/Careers) → lowercase page
 * 3. stray characters at the end of a pasted link → clean address
 * Anything else is a real 404 (HTTP status 404).
 * Old article links (/blog-details?id=…) have their own route in ../blog-details.
 *
 * Rendered on demand like the product pages, not force-dynamic: a dynamic page streams the loading
 * screen first, and once streaming starts the status is fixed at 200, which Google reads as a soft 404.
 */
export const revalidate = 300;
export const dynamicParams = true;
export async function generateStaticParams() {
  return [];
}

const KNOWN = new Set([
  "/", "/products", "/solutions", "/industries", "/locations", "/case-studies", "/insights", "/glossary", "/about", "/careers",
  "/partner-with-us", "/contact", "/book-a-demo", "/faqs", "/ai-solution", "/privacy-policy", "/terms", "/cookie-policy",
  "/disclaimer", "/grievance-officer", "/security", "/accessibility",
]);

type Props = { params: Promise<{ slug: string[] }> };

export default async function CatchAll({ params }: Props) {
  const { slug } = await params;
  const path = "/" + slug.map((s) => decodeURIComponent(s)).join("/");

  const r = await getRedirect(path);
  if (r?.to) (r.permanent ? permanentRedirect : redirect)(r.to);

  const lower = path.toLowerCase();
  if (lower !== path && (KNOWN.has(lower) || /^\/(products|solutions|industries|locations|case-studies|insights|glossary|careers)\//.test(lower))) permanentRedirect(lower);

  const clean = path.replace(/(%20|\s|[,.;:'")\]])+$/g, "");
  if (clean && clean !== path) permanentRedirect(clean);

  notFound();
}
