/**
 * Old asktek.net addresses → new pages (301), so existing Google rankings carry over.
 * Used by next.config.ts (redirects) and by article links (components/Prose.tsx), which point straight at the new page.
 */
export const legacyRedirects = [
  ["/erp-for-textiles-and-garments", "/products/garment-erp-knit-woven"],
  ["/buying_house_management", "/products/buying-house-management"],
  ["/garment_inspection_softwares", "/products/garment-inspection-software"],
  ["/garments_sampling_software", "/products/garment-erp-brands"],
  ["/operation_bulletin", "/products/operation-bulletin-quick-ob"],
  ["/Target_HRMS_HR_and_Payroll_Solutions", "/products/target-360-hrms"],
  ["/optimize_garment_manufacturing", "/products"],
  ["/explore_production_solutions", "/products"],
  ["/ai_solution", "/ai-solution"],
  ["/partner_with_us", "/partner-with-us"],
  ["/about-us", "/about"],
  ["/OurTeam", "/about#leadership"],
  ["/Our_Engagement_Model", "/about#engagement"],
  ["/case_study", "/case-studies"],
  ["/blog", "/insights"],
  ["/contact-us", "/contact"],
  // Old asktek.net sitemap pages with no page of their own on the new site.
  ["/industries_we_serve", "/industries"],
  ["/erp-software-services", "/products"],
  ["/target_scm_supply_chain_managements", "/products"],
  ["/target_order_management_system", "/products/garment-erp-knit-woven"],
  ["/garments_exports_software", "/solutions/export-documentation-software"],
  ["/pricing", "/book-a-demo"],
  ["/hire_a_developer", "/careers"],
  ["/services", "/about"],
  ["/services2", "/about"],
  ["/service-details", "/about"],
  ["/mobile-app-solutions", "/about"],
  ["/enterprise-application-services", "/about"],
  ["/ecommerce-application-development", "/about"],
  ["/ui-ux-strategy", "/about"],
  ["/digital-marketing-services", "/about"],
] as const;

const legacyMap = new Map<string, string>(legacyRedirects.map(([from, to]) => [from.toLowerCase(), to]));
const OWN_SITE = /^https?:\/\/(?:www\.)?asktek\.net(?=[/?#]|$)/i;

/**
 * A link typed in the CMS, made safe for the page: "www.example.com" gets https:// (without it the browser
 * treats it as a path on this site, a 404), links to asktek.net become relative, and old asktek.net
 * addresses go straight to their new page instead of through a redirect.
 */
export function cleanLink(url: string): string {
  let u = url.trim();
  if (/^www\./i.test(u)) u = `https://${u}`;
  if (!OWN_SITE.test(u)) return u;
  u = u.replace(OWN_SITE, "") || "/";
  const cut = u.search(/[?#]/);
  const path = cut < 0 ? u : u.slice(0, cut);
  const to = legacyMap.get(path.replace(/\/$/, "").toLowerCase());
  return to ? to : u.startsWith("/") ? u : `/${u}`;
}
