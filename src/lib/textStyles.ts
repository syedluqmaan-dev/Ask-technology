/**
 * Text styles editors can pick in the CMS rich text editor (Articles, Legal pages), like in Word:
 * text size, font and colour. The same list styles the text in the editor (payload.config.ts → TextStateFeature)
 * and on the website (components/Prose.tsx), so what the editor sees is what the page shows.
 * Only website fonts and brand colours are offered, so every page stays on brand.
 */
export const TEXT_STATE = {
  size: {
    small: { label: "Small text", css: { "font-size": "0.875em" } },
    large: { label: "Large text", css: { "font-size": "1.2em" } },
    xlarge: { label: "Extra large text", css: { "font-size": "1.45em", "line-height": "1.35" } },
  },
  font: {
    heading: { label: "Heading font (Sora)", css: { "font-family": "var(--font-head, 'Sora'), system-ui, sans-serif" } },
    body: { label: "Body font (Manrope)", css: { "font-family": "var(--font-body, 'Manrope'), system-ui, sans-serif" } },
  },
  color: {
    blue: { label: "Brand blue", css: { color: "#2c3e9e" } },
    sky: { label: "Sky blue", css: { color: "#1c97dd" } },
    dark: { label: "Dark", css: { color: "#17213f" } },
    grey: { label: "Grey", css: { color: "#5b6680" } },
  },
} as const;

type State = Record<string, Record<string, { css: Record<string, string> }>>;

/** Inline style for a text node's chosen styles ({ size: "large", font: "heading" }), as React CSS properties. */
export function textStateStyle(chosen: unknown): Record<string, string> | undefined {
  if (!chosen || typeof chosen !== "object") return undefined;
  const style: Record<string, string> = {};
  for (const [key, value] of Object.entries(chosen as Record<string, unknown>)) {
    const css = (TEXT_STATE as unknown as State)[key]?.[String(value)]?.css;
    if (!css) continue;
    for (const [prop, v] of Object.entries(css)) style[prop.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase())] = v;
  }
  return Object.keys(style).length ? style : undefined;
}
