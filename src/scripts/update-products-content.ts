/**
 * Updates only the six product pages in the CMS with the content in src/content/products.ts
 * (the copy taken from the old asktek.net product pages). Nothing else in the CMS is touched,
 * so it is safe to run on the live database. Sections the new product page no longer shows
 * (problems, comparison table, modes, quick steps, hero flow, closing CTA) are cleared.
 *
 *   npx payload run src/scripts/update-products-content.ts
 */
import { getPayload, type Payload } from "payload";
import config from "@payload-config";
import * as D from "../content";

const payload: Payload = await getPayload({ config });
const L = (a?: string[]) => (a || []).join("\n");

for (const p of D.products) {
  const found = await payload.find({ collection: "products", where: { slug: { equals: p.slug } }, limit: 1, overrideAccess: true, draft: true });
  const doc = found.docs[0];
  if (!doc) {
    console.log(`  skipped ${p.slug} (not in the CMS; run the full seed first)`);
    continue;
  }
  await payload.update({
    collection: "products",
    id: doc.id,
    overrideAccess: true,
    context: { disableRevalidate: true },
    data: {
      _status: "published",
      heroTitle: p.heroTitle ?? "",
      heroText: p.heroText ?? "",
      intro: p.intro,
      answer: p.answer,
      seo: { title: p.seo.title, description: p.seo.description },
      tags: L(p.tags),
      features: p.features.map(({ title, text, icon }) => ({ title, text, icon })),
      benefits: p.benefits?.map(({ title, text }) => ({ title, text })) ?? [],
      benefitsTitle: "",
      benefitsLead: "",
      featuresTitle: "",
      featuresLead: "",
      roles: p.roles?.map((r) => ({ title: r.title, points: L(r.points) })) ?? [],
      rolesTitle: p.rolesTitle ?? "",
      steps: L(p.steps),
      stepsTitle: p.stepsTitle ?? "",
      stepsLead: p.stepsLead ?? "",
      stepsImagePath: p.stepsImage ?? "",
      stepsImageAlt: p.stepsImageAlt ?? "",
      faqs: p.faqs,
      reportsTitle: p.reports?.title ?? "",
      reportsLead: p.reports?.lead ?? "",
      reportsNote: p.reports?.note ?? "",
      reports: p.reports?.items.map((r) => ({ title: r.title, text: r.text, stats: r.stats, points: L(r.points), imagePath: r.image })) ?? [],
      heroFlow: [],
      problemsTitle: "",
      problemsLead: "",
      problems: [],
      modesTitle: "",
      modesLead: "",
      modes: [],
      modesFlow: "",
      quickStepsTitle: "",
      quickStepsLead: "",
      quickSteps: [],
      compareTitle: "",
      compareLead: "",
      compareThem: "",
      compareRows: [],
      ctaTitle: "",
      ctaText: "",
    } as never,
  });
  console.log(`  updated ${p.name}`);
}
console.log("Done. Pages refresh within an hour, or straight away after a redeploy.");
process.exit(0);
