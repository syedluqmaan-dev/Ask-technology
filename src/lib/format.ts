import type { Settings } from "./types";

export const fmtDate = (iso: string) => {
  const d = new Date(iso.length <= 10 ? `${iso}T00:00:00Z` : iso);
  return isNaN(d.getTime()) ? "" : d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
};

export const isoDate = (iso: string) => {
  const d = new Date(iso.length <= 10 ? `${iso}T00:00:00Z` : iso);
  return isNaN(d.getTime()) ? undefined : d.toISOString();
};

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 90)
    .replace(/-+$/g, "");

/** Text area in the CMS → list of lines. */
export const lines = (v: unknown): string[] =>
  Array.isArray(v)
    ? v.map((x) => (typeof x === "string" ? x : (x as { text?: string })?.text || "")).filter(Boolean)
    : typeof v === "string"
      ? v.split(/\r?\n/).map((s) => s.trim()).filter(Boolean)
      : [];

/** Words ending in a full stop that do not end a sentence. */
const ABBREV = /(?:^|\s)(?:e\.g|i\.e|etc|vs|no|nos|pvt|ltd|co|inc|corp|mr|mrs|ms|dr|st|approx|rs|dept|govt|opp|nr|rd|bldg|flr|ave|blvd|sq|ft|jr|sr|[A-Z])\.$/i;

/**
 * Short texts (headings, intros, card texts) show each sentence on its own line, so a new sentence never
 * starts at the end of a line: "Win the order.⏎Keep the margin." The site shows the break (globals.css,
 * white-space: pre-line). Only for 2 or 3 sentences up to ~320 characters; longer paragraphs flow as usual.
 * Text the editor already broke with Enter is left exactly as typed.
 */
export function sentenceLines(text: string): string {
  if (!text || text.includes("\n") || text.length > 320) return text;
  const parts: string[] = [];
  let start = 0;
  const re = /[.!?](?=\s+["“(]?[A-Z0-9])/g;
  for (let m = re.exec(text); m; m = re.exec(text)) {
    const end = m.index + 1;
    if (text[m.index] === "." && ABBREV.test(text.slice(Math.max(0, m.index - 8), end))) continue;
    parts.push(text.slice(start, end).trim());
    start = end;
  }
  parts.push(text.slice(start).trim());
  const sentences = parts.filter(Boolean);
  return sentences.length >= 2 && sentences.length <= 3 ? sentences.join("\n") : text;
}

const NB = "\u00a0";
/** Short words that belong with the word after them: a line never ends on "for", "the", "with"… */
const BIND_NEXT = /(?<=^|[\s(“"])(a|an|the|to|of|in|on|at|by|as|is|or|and|for|with|from|into|per|via|&)( +)(?=\S)/gi;
/** Names that never split across two lines. */
const NAMES = /\b(TARGET|Target|ASK|Quick|Inspection|TARGET 360|Target 360) (360°?|Technology|OB|BMS|HRMS|ERP|On Go|Brands)\b/g;

/**
 * Typesetting for every CMS text on the site (run where the CMS text is read, lib/cms.ts), so lines break
 * where a reader expects on every screen: short words stay with the next word ("for⍽apparel", "with⍽TARGET"),
 * product names stay whole ("TARGET⍽360°", "ASK⍽Technology", "Quick⍽OB"), numbers stay with their unit
 * ("30⍽minutes", "20+⍽years") and a dash stays with the word before it. Uses no-break spaces: nothing else changes.
 */
export function typeset(text: string): string {
  if (!text || !text.includes(" ")) return text;
  return text
    .replace(NAMES, `$1${NB}$2`)
    .replace(NAMES, `$1${NB}$2`) // "TARGET 360 ERP": second pass joins "360" and "ERP"
    .replace(BIND_NEXT, `$1${NB}`)
    .replace(/(?<=^|\s)(\d[\d,.]*[%+]?) +(?=[A-Za-z])/g, `$1${NB}`)
    .replace(/ ([–—]) /g, `${NB}$1 `);
}

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;
export const waHref = (num: string, text?: string) =>
  `https://wa.me/${num.replace(/\D/g, "")}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const fullAddress = (s: Settings) =>
  [s.address.street, s.address.city, `${s.address.region} ${s.address.postalCode}`, "India"].filter(Boolean).join(", ");

/** Replace {{tokens}} in legal pages with live settings. */
export function fillTokens(text: string, s: Settings, json = false): string {
  const map: Record<string, string> = {
    company: s.company.registeredName || s.legalName,
    brand: s.name,
    site: s.url.replace(/^https?:\/\//, ""),
    address: fullAddress(s),
    email: s.email,
    phone: s.phone,
    grievanceName: s.grievance.name,
    grievanceEmail: s.grievance.email,
    grievanceAddress: s.grievance.address,
  };
  // Inside JSON (rich text) a value is escaped like any JSON string.
  const esc = (v: string) => (json ? JSON.stringify(v).slice(1, -1) : v);
  // Values are inserted on one line, so a token never breaks the text (or the rich-text JSON) it sits in.
  return text.replace(/\{\{(\w+)\}\}/g, (m, k: string) => (k in map ? esc((map[k] ?? "").replace(/\s*\n\s*/g, " ")) : m));
}

export const truncate = (s: string, n: number) => (s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…" : s);

export const absUrl = (base: string, path = "/") => (/^https?:\/\//.test(path) ? path : `${base}${path.startsWith("/") ? "" : "/"}${path}`);

/** Headings (h2 with id) from HTML, for the table of contents. */
export const tocFromHtml = (html: string) =>
  [...html.matchAll(/<h2[^>]*id="([^"]+)"[^>]*>(.*?)<\/h2>/g)].map((m) => ({ id: m[1], text: m[2].replace(/<[^>]+>/g, "") }));
