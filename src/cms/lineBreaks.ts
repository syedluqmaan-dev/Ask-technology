import type { CollectionConfig, Field, GlobalConfig } from "payload";

/**
 * Headings and short sentences in the CMS are multi-line boxes, so editors can press Enter where a line should
 * break on the website, as in Word (the site shows those breaks: globals.css → body { white-space: pre-line }).
 * Turns single-line text fields such as title, headline, tagline, text and every "…Title" into multi-line boxes.
 * Not changed: SEO titles (one line in Google), a document's own title in the CMS lists, names, labels, links.
 * Both kinds are stored the same way, so no database change is needed.
 */
const HEADING = /^(title|headline|heading|subtitle|tagline|text|caption|lead)$|(Title|Lead|Note|Bridge|Eyebrow)$/;
const HELP = "Press Enter where the line should break on the website.";

type AnyField = Field & { name?: string; type: string; hasMany?: boolean; fields?: Field[]; tabs?: { fields: Field[] }[]; blocks?: { fields: Field[] }[]; admin?: Record<string, unknown> };

function convert(fields: Field[], skip: string | undefined): Field[] {
  return fields.map((raw) => {
    const f = raw as AnyField;
    if (f.type === "group" && f.name === "seo") return raw;
    if (f.fields) return { ...f, fields: convert(f.fields, undefined) } as Field;
    if (f.tabs) return { ...f, tabs: f.tabs.map((t) => ({ ...t, fields: convert(t.fields, skip) })) } as Field;
    if (f.blocks) return { ...f, blocks: f.blocks.map((b) => ({ ...b, fields: convert(b.fields, undefined) })) } as Field;
    if (f.type !== "text" || f.hasMany || !f.name || f.name === skip || !HEADING.test(f.name)) return raw;
    const admin = (f.admin || {}) as { description?: unknown; rows?: number };
    const description = typeof admin.description === "string" ? `${admin.description} ${HELP}` : admin.description ?? HELP;
    return { ...f, type: "textarea", admin: { ...admin, rows: 2, description } } as Field;
  });
}

export const withLineBreaks = <T extends CollectionConfig | GlobalConfig>(c: T): T => ({
  ...c,
  // A collection's own title stays one line: the CMS uses it in lists and links.
  fields: convert(c.fields, "admin" in c && c.admin && "useAsTitle" in c.admin ? (c.admin.useAsTitle as string) : undefined),
});
