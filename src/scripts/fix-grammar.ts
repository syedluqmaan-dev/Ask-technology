/**
 * Applies the approved grammar corrections (doc "Grammar corrections – product pages") to the CMS.
 * Only exact matches of the old text are changed; every other word stays as the client left it.
 *
 *   npx payload run src/scripts/fix-grammar.ts            (dry run: shows what would change)
 *   npx payload run src/scripts/fix-grammar.ts -- --write (saves the changes)
 */
import { getPayload, type Payload } from "payload";
import config from "@payload-config";
import { GRAMMAR_FIXES, fixText } from "./grammarFixes";

const WRITE = process.argv.includes("--write");
const payload: Payload = await getPayload({ config });
const hits = new Map<number, number>();
const SKIP = new Set(["id", "slug", "createdAt", "updatedAt", "_status", "publishedAt", "url", "filename"]);

/** Returns a corrected copy of a value, and the paths that changed. */
function walk(v: unknown, path: string, changed: string[]): unknown {
  if (typeof v === "string") {
    const out = fixText(v, (i) => hits.set(i, (hits.get(i) ?? 0) + 1));
    if (out !== v) changed.push(`${path}\n      - ${v.slice(0, 110)}\n      + ${out.slice(0, 110)}`);
    return out;
  }
  if (Array.isArray(v)) return v.map((x, i) => walk(x, `${path}[${i}]`, changed));
  if (v && typeof v === "object") {
    const o: Record<string, unknown> = {};
    for (const [k, x] of Object.entries(v)) o[k] = SKIP.has(k) ? x : walk(x, path ? `${path}.${k}` : k, changed);
    return o;
  }
  return v;
}

function diff(before: Record<string, unknown>, after: Record<string, unknown>) {
  const data: Record<string, unknown> = {};
  for (const k of Object.keys(after)) if (k !== "updatedAt" && k !== "createdAt" && JSON.stringify(before[k]) !== JSON.stringify(after[k])) data[k] = after[k];
  return data;
}

for (const collection of ["products", "solutions", "industries", "case-studies", "countries", "cities", "testimonials", "clients", "posts", "glossary", "jobs", "legal"] as const) {
  const { docs } = await payload.find({ collection, limit: 100, depth: 0, draft: true, overrideAccess: true });
  for (const doc of docs) {
    const changed: string[] = [];
    const fixed = walk(doc, "", changed) as Record<string, unknown>;
    if (!changed.length) continue;
    // A draft the client has not published yet stays a draft: the live copy is corrected on its own.
    const live = (await payload.find({ collection, where: { id: { equals: doc.id } }, depth: 0, draft: false, overrideAccess: true })).docs[0] as unknown as Record<string, unknown> | undefined;
    const strip = (o?: Record<string, unknown>) => JSON.stringify({ ...o, updatedAt: 0, _status: 0 });
    const pendingDraft = doc._status === "draft" && live && strip(live) !== strip(doc as never);
    console.log(`\n${collection}/${(doc as { slug?: string }).slug ?? doc.id} (${pendingDraft ? "live copy + unpublished draft" : "live"}): ${changed.length} change(s)`);
    for (const c of changed) console.log("   " + c);
    if (!WRITE) continue;
    const opts = { collection, id: doc.id, overrideAccess: true, depth: 0, context: { disableRevalidate: true } } as const;
    if (doc._status === "draft" && live?._status !== "published") {
      // Never published: correct the draft only.
      await payload.update({ ...opts, draft: true, data: { ...diff(doc as never, fixed), _status: "draft" } as never });
    } else if (pendingDraft) {
      const liveFixed = walk(live, "", []) as Record<string, unknown>;
      // Payload saves on top of the latest version (the draft), so every field the draft changed is reset to its live value.
      const keepLive = Object.fromEntries(Object.keys(diff(live!, doc as never)).map((k) => [k, liveFixed[k] ?? null]));
      await payload.update({ ...opts, data: { ...keepLive, ...diff(live!, liveFixed), _status: "published" } as never });
      await payload.update({ ...opts, draft: true, data: { ...diff(live!, liveFixed), ...diff(liveFixed, fixed), _status: "draft" } as never });
    } else {
      await payload.update({ ...opts, data: { ...diff(doc as never, fixed), ...("_status" in doc ? { _status: "published" } : {}) } as never });
    }
  }
}

for (const slug of ["home-page", "about-page", "ai-page", "careers-page", "partner-page", "contact-page", "demo-page", "site-settings", "navigation"] as const) {
  const g = (await payload.findGlobal({ slug, depth: 0, draft: true, overrideAccess: true })) as unknown as Record<string, unknown>;
  const changed: string[] = [];
  const fixed = walk(g, "", changed) as Record<string, unknown>;
  if (!changed.length) continue;
  const live = g._status === "draft" ? ((await payload.findGlobal({ slug, depth: 0, draft: false, overrideAccess: true })) as unknown as Record<string, unknown>) : undefined;
  const strip = (o?: Record<string, unknown>) => JSON.stringify({ ...o, updatedAt: 0, _status: 0 });
  const pendingDraft = !!live && strip(live) !== strip(g);
  console.log(`\n${slug} (${pendingDraft ? "live copy + unpublished draft" : "live"}): ${changed.length} change(s)`);
  for (const c of changed) console.log("   " + c);
  if (!WRITE) continue;
  const opts = { slug, overrideAccess: true, depth: 0, context: { disableRevalidate: true } } as const;
  if (pendingDraft) {
    const liveFixed = walk(live, "", []) as Record<string, unknown>;
    const keepLive = Object.fromEntries(Object.keys(diff(live!, g)).map((k) => [k, liveFixed[k] ?? null]));
    await payload.updateGlobal({ ...opts, data: { ...keepLive, ...diff(live!, liveFixed), _status: "published" } as never });
    await payload.updateGlobal({ ...opts, draft: true, data: { ...diff(live!, liveFixed), ...diff(liveFixed, fixed), _status: "draft" } as never });
  } else {
    await payload.updateGlobal({ ...opts, data: { ...diff(g, fixed), ...("_status" in g ? { _status: "published" } : {}) } as never });
  }
}

const unused = GRAMMAR_FIXES.map((f, i) => (hits.has(i) ? null : `  #${i} ${String(f[0]).slice(0, 70)}`)).filter(Boolean);
console.log(`\n${WRITE ? "Saved." : "Dry run, nothing saved."} ${hits.size}/${GRAMMAR_FIXES.length} corrections found in the CMS.`);
if (unused.length) console.log("Not found in the CMS:\n" + unused.join("\n"));
process.exit(0);
