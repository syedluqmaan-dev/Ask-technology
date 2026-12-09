import { RichText, type JSXConvertersFunction } from "@payloadcms/richtext-lexical/react";
import type { SerializedEditorState } from "@payloadcms/richtext-lexical/lexical";
import type { Rich, Settings } from "@/lib/types";
import { fillTokens } from "@/lib/format";
import { normalizeHeadings } from "@/lib/headings";
import { textStateStyle } from "@/lib/textStyles";

type Block = { format?: string; indent?: number; children?: unknown[] };
const HEADINGS = new Set(["h1", "h2", "h3", "h4", "h5", "h6"]);

/** Alignment and indent the editor set on a paragraph or heading (the default renderer drops both). */
function blockStyle(node: Block): React.CSSProperties | undefined {
  const style: React.CSSProperties = {};
  const f = node.format;
  if (f === "center" || f === "right" || f === "justify") style.textAlign = f;
  else if (f === "end") style.textAlign = "end";
  if (node.indent && node.indent > 0) style.paddingInlineStart = `${node.indent * 1.5}em`;
  return Object.keys(style).length ? style : undefined;
}

/** The default converters, plus alignment, indent and the text size, font and colour chosen in the CMS (lib/textStyles.ts). */
const converters: JSXConvertersFunction = ({ defaultConverters }) => ({
  ...defaultConverters,
  paragraph: ({ node, nodesToJSX }) => {
    const children = nodesToJSX({ nodes: node.children });
    return <p style={blockStyle(node as Block)}>{children?.length ? children : <br />}</p>;
  },
  heading: ({ node, nodesToJSX }) => {
    const Tag = (HEADINGS.has(node.tag) ? node.tag : "h2") as "h2";
    return <Tag style={blockStyle(node as Block)}>{nodesToJSX({ nodes: node.children })}</Tag>;
  },
  text: (args) => {
    const base = typeof defaultConverters.text === "function" ? defaultConverters.text(args) : args.node.text;
    const style = textStateStyle((args.node as { $?: unknown }).$);
    return style ? <span style={style}>{base}</span> : base;
  },
});

/** Article and legal body: Lexical JSON from the CMS, or HTML from the built-in defaults. Fills {{tokens}} from settings. */
export function Prose({ body: raw, s }: { body: Rich; s?: Settings }) {
  const body = normalizeHeadings(raw);
  if (body.lexical) {
    const data = s ? (JSON.parse(fillTokens(JSON.stringify(body.lexical), s, true)) as SerializedEditorState) : (body.lexical as SerializedEditorState);
    return (
      <div className="article">
        <RichText data={data} converters={converters} />
      </div>
    );
  }
  if (body.html) {
    return <div className="article" dangerouslySetInnerHTML={{ __html: s ? fillTokens(body.html, s) : body.html }} />;
  }
  return null;
}
