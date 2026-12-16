import { Fragment } from "react";
import Link from "next/link";
import { Arrow, Check, Icon, Plus } from "./Icon";
import { Img } from "./Img";
import { JsonLd } from "./JsonLd";
import { Reveal } from "./Reveal";
import { breadcrumbs, faqPage } from "@/lib/schema";
import { fmtDate, telHref } from "@/lib/format";
import type { CaseStudy, Client, Faq, Feature, Post, Settings } from "@/lib/types";

export { Img };

type Crumb = { name: string; path: string };

/** Breadcrumbs: visible trail plus BreadcrumbList structured data. */
export function Crumbs({ s, items }: { s: Settings; items: Crumb[] }) {
  const all = [{ name: "Home", path: "/" }, ...items];
  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb">
        {all.map((it, i) => (
          <span key={it.path}>
            {i > 0 && " / "}
            {i === all.length - 1 ? <span aria-current="page">{it.name}</span> : <Link href={it.path}>{it.name}</Link>}
          </span>
        ))}
      </nav>
      <JsonLd data={breadcrumbs(s, all)} />
    </>
  );
}

/** Inner page hero in the approved design. Pass `aside` for the two-column version with an image. */
export function PageHero({
  s, crumbs, eyebrow, title, lead, answer, actions, aside, children, small,
}: {
  s: Settings;
  crumbs: Crumb[];
  eyebrow?: string;
  title: React.ReactNode;
  lead?: string;
  answer?: { q: string; a: string };
  actions?: React.ReactNode;
  aside?: React.ReactNode;
  children?: React.ReactNode;
  small?: boolean;
}) {
  const text = (
    <div style={aside ? undefined : { maxWidth: 820 }}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1 className={`h1${small || aside ? " sm" : ""}`}>{typeof title === "string" ? <Phrases text={title} /> : title}</h1>
      {lead && <p className="lead" style={{ marginTop: 22, maxWidth: 680 }}>{lead}</p>}
      {answer && (
        <div className="answer">
          <h2>{answer.q}</h2>
          <p>{answer.a}</p>
        </div>
      )}
      {actions && <div className="btn-row" style={{ marginTop: 30 }}>{actions}</div>}
      {children}
    </div>
  );
  return (
    <section className="page-hero">
      <div className="wrap">
        <Crumbs s={s} items={crumbs} />
        {aside ? <div className="split wide-r">{text}{aside}</div> : text}
      </div>
    </section>
  );
}

/** Section heading: eyebrow, h2 and optional sub line. */
export function SectionHead({ eyebrow, title, sub, center, id }: { eyebrow?: string; title: React.ReactNode; sub?: React.ReactNode; center?: boolean; id?: string }) {
  return (
    <Reveal className={`section-head${center ? " center" : ""}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="h2" id={id}>{typeof title === "string" ? <Phrases text={title} /> : title}</h2>
      {sub && <p className="sub">{sub}</p>}
    </Reveal>
  );
}

/** FAQ block in the approved two-column layout, with FAQPage structured data. */
export function FaqSection({ s, faqs, title = "Frequently asked questions", tint, withSchema = true, id = "faq" }: { s: Settings; faqs: Faq[]; title?: string; tint?: boolean; withSchema?: boolean; id?: string }) {
  if (!faqs.length) return null;
  return (
    <section className={`section${tint ? " bg-tint" : ""}`} id={id}>
      <div className="wrap split top">
        <Reveal>
          <p className="eyebrow">FAQs</p>
          <h2 className="h2"><Phrases text={title} /></h2>
          <p className="sub" style={{ marginTop: 18 }}>
            Something else on your mind? Call <a href={telHref(s.phone)}>{s.phone}</a> or write to <a href={`mailto:${s.email}`}>{s.email}</a>.
          </p>
        </Reveal>
        <div className="faq">
          {faqs.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>{f.q}<Plus /></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
      {withSchema && <JsonLd data={faqPage(faqs)} />}
    </section>
  );
}

/** Feature cards with icon, title and text. */
export function FeatureGrid({ items, cols = 3 }: { items: Feature[]; cols?: 2 | 3 | 4 }) {
  return (
    <div className={`grid g${cols}`}>
      {items.map((f, i) => (
        <Reveal key={f.title} className="feat" delay={(i % cols) * 70}>
          <span className="ico"><Icon name={f.icon ?? "layers"} /></span>
          <h3>{f.title}</h3>
          <p className="body">{f.text}</p>
        </Reveal>
      ))}
    </div>
  );
}

export function Ticks({ items, two }: { items: string[]; two?: boolean }) {
  return (
    <ul className={`ticklist${two ? " tick2" : ""}`}>
      {items.map((x) => <li key={x}><Check />{x}</li>)}
    </ul>
  );
}

/** Numbered process steps. */
export function StepGrid({ items }: { items: string[] }) {
  return (
    <ol className="steps grid g3" style={{ gap: 16 }}>
      {items.map((x, i) => (
        <Reveal as="li" key={x}><span className="n">Step {i + 1}</span><h3>{x}</h3></Reveal>
      ))}
    </ol>
  );
}

/** Company name without endings such as "Ltd" or "Private Limited", so "Padma Textiles Ltd" finds the logo saved as "Padma Textiles". */
const companyKey = (name: string) => name.toLowerCase().replace(/\s+/g, " ").replace(/[^a-z0-9 ]/g, "").replace(/\b(private|pvt|limited|ltd)\b/g, "").replace(/\s+/g, "");
/** Logos for story customers that are not in CMS → Client logos yet. A logo added in the CMS wins. */
const STORY_LOGOS: [string, string][] = [["aienterprises", "/images/clients/aie-group.png"]];

/** Client logo lookup by company name, for the customer story cards, pages and menu. */
export const logoLookup = (clients: Client[]) => {
  const m = new Map<string, string | undefined>(STORY_LOGOS);
  for (const c of clients) if (c.logo) m.set(companyKey(c.name), c.logo);
  return (name: string) => m.get(companyKey(name));
};

/**
 * Card picture for customer stories and articles. Uploaded pictures come in any shape (wide banners, 4:3 photos),
 * so the whole picture is shown, never cropped, and a soft blurred copy of it fills the rest of the box.
 * Without a picture, the label shows on a soft gradient so the box is never empty.
 */
function CardCover({ src, label, priority }: { src?: string; label: string; priority?: boolean }) {
  return (
    <div className={`cover${src ? " has-img" : ""}`} data-client={label}>
      {/* The blurred fill is a tiny 64px copy, loaded only when the card is near the screen. */}
      {src && <span className="cover-fill" aria-hidden="true"><Img src={src} alt="" width={64} height={40} sizes="64px" /></span>}
      {src && <Img src={src} alt="" width={900} height={563} priority={priority} sizes="(max-width: 640px) 92vw, (max-width: 900px) 46vw, 370px" />}
    </div>
  );
}

export function CaseCard({ c, logo, priority }: { c: CaseStudy; logo?: string; priority?: boolean }) {
  return (
    <Link className="card case" href={`/case-studies/${c.slug}`}>
      {/* Branded placeholder (client name on a soft gradient) sits under the photo, so a missing image never leaves an empty box. */}
      <CardCover src={c.cardImage || c.image} label={c.client} priority={priority} />
      <div className="body-pad">
        <div className="meta"><span className="badge">{c.productLabel}</span>{c.location && <span className="small">{c.location}</span>}</div>
        <h3>{c.title}</h3>
        {/* Result numbers side by side; a story without numbers shows a short summary, so no card has an empty middle. */}
        {c.results?.length ? (
          <div className="result-row">
            {c.results.slice(0, 2).map((r) => <div key={r.label}><strong>{r.value}</strong><span>{r.label}</span></div>)}
          </div>
        ) : c.about ? <p className="case-sum">{c.about}</p> : null}
        <div className="client">
          {logo && <Img src={logo} alt="" width={40} height={40} sizes="40px" />}
          <span>{c.client}</span>
        </div>
      </div>
    </Link>
  );
}

/** The few fields an article card needs. Lists pass only these, never the article text, so the page stays small. */
export type PostSummary = Pick<Post, "slug" | "title" | "category" | "date" | "image" | "cardImage">;
export const postSummary = ({ slug, title, category, date, image, cardImage }: Post): PostSummary => ({ slug, title, category, date, image, cardImage });

/** Article card with its cover picture, like the case study cards. Without a picture, the topic shows on a soft gradient. */
export function PostCard({ p, priority }: { p: PostSummary; priority?: boolean }) {
  return (
    <Link className="card case post-card" href={`/insights/${p.slug}`}>
      <CardCover src={p.cardImage || p.image} label={p.category} priority={priority} />
      <div className="body-pad">
        <div className="meta">
          <span className="badge">{p.category}</span>
          <time className="small" dateTime={p.date}>{fmtDate(p.date)}</time>
        </div>
        <h3>{p.title}</h3>
        <span className="link">Read article <Arrow /></span>
      </div>
    </Link>
  );
}

/** Small linked card used for related products, solutions and places. */
export function LinkCard({ href, title, text, icon, cta = "Learn more" }: { href: string; title: string; text?: string; icon?: Feature["icon"]; cta?: string }) {
  return (
    <Link className="card" href={href} style={{ gap: 10 }}>
      {icon && <span className="ico"><Icon name={icon} /></span>}
      <b style={{ fontSize: 17, marginTop: icon ? 8 : 0 }}>{title}</b>
      {text && <span className="body">{text}</span>}
      <span className="link">{cta} <Arrow /></span>
    </Link>
  );
}

/** Heading text with the chosen words shown in the brand gradient. */
/**
 * Shows the CMS "gradient words" in blue. Forgiving of editor typos: ignores extra spaces and letter case,
 * and if the words don't all match, highlights the longest leading part that does.
 */
/** Phrases that must never split across two lines in a heading, on any screen. */
const KEEP_TOGETHER = ["Knit & Woven Apparel", "Knit and Woven Apparel", "AI-Powered", "TARGET 360°", "Target 360°", "TARGET 360", "Target 360", "ERP Solution", "ASK Technology"];

/** Wraps the keep-together phrases in a no-wrap span. */
export function Nowrap({ text }: { text: string }): React.ReactNode {
  for (const ph of KEEP_TOGETHER) {
    const i = text.indexOf(ph);
    if (i >= 0) {
      return <>{i > 0 && <Nowrap text={text.slice(0, i)} />}<span className="nowrap">{ph}</span>{i + ph.length < text.length && <Nowrap text={text.slice(i + ph.length)} />}</>;
    }
  }
  return text;
}

/** "Name – sentence" headings: the part before the first spaced dash and the rest, or null when there is no dash. */
export function splitHeading(text: string): [string, string] | null {
  const m = text.match(/\s+[–—-]\s+/);
  if (!m || !m.index) return null;
  const rest = text.slice(m.index + m[0].length);
  return rest ? [text.slice(0, m.index), rest] : null;
}

/** Words a heading line may break before: each starts a new phrase ("… business | with TARGET 360°"). */
const PHRASE_START = /^(with|for|from|through|to|into|in|on|across|and|that|where|when|while|so|by|of|at|without|via)$/i;
const NB = /\u00a0/g;

/**
 * Heading text laid out in phrases, like a typeset page: a line breaks only between phrases, never inside one,
 * on every screen. A phrase starts at a word such as "with", "for" or "through", after a comma, colon or dash,
 * and at the highlighted words; the highlighted words and the words after them up to the next phrase stay
 * together ("textile and garment business"). Each phrase is an inline block: kept whole when it fits the line,
 * wrapped inside only when the screen is narrower than the phrase itself, so nothing ever overflows.
 * Lines typed with Enter in the CMS stay as typed.
 */
export function Phrases({ text, accent }: { text: string; accent?: string }) {
  // Long headings get a smaller size (globals.css → .phr-l, .phr-xl), so each phrase still fits on a line.
  const size = text.length > 70 ? " phr-xl" : text.length > 48 ? " phr-l" : "";
  return (
    <span className={`phr${size}`}>
      {text.split("\n").map((line, li) => (
        <Fragment key={li}>
          {li > 0 && "\n"}
          <PhraseLine line={line} accent={accent} />
        </Fragment>
      ))}
    </span>
  );
}

/**
 * A heading line that must take at most two lines on every screen (home hero subtitle). It breaks at the
 * phrase boundary that gives the most even lines, never inside the highlighted words, and the CSS scales the
 * font to the column so the longer line always fits (globals.css → .two-lines).
 */
export function TwoLines({ text, accent }: { text: string; accent?: string }) {
  const words = text.replace(NB, " ").trim().split(/\s+/);
  const range = accentRange(words.join(" "), accent);
  let best: [string, string] | null = null;
  let pos = 0;
  for (let i = 1; i < words.length; i++) {
    pos += words[i - 1].length + 1;
    if (range && pos > range[0] && pos < range[1]) continue; // never split the highlighted words
    const a = words.slice(0, i).join(" "), b = words.slice(i).join(" ");
    const boundary = PHRASE_START.test(words[i]) || /[,:;–—]$/.test(words[i - 1]) || (range && (pos === range[0] || pos === range[1] + 1));
    if (!boundary) continue;
    if (!best || Math.max(a.length, b.length) < Math.max(best[0].length, best[1].length)) best = [a, b];
  }
  if (!best) return <Accent text={text} accent={accent} />;
  const chars = Math.max(best[0].length, best[1].length);
  return (
    <span className="two-lines" style={{ "--chars": chars } as React.CSSProperties}>
      <span className="line"><Accent text={best[0]} accent={accent} /></span>{" "}
      <span className="line"><Accent text={best[1]} accent={accent} /></span>
    </span>
  );
}

/** Where the highlighted words sit in a line: [start, end), or null. Highlights the longest leading part that matches. */
function accentRange(line: string, accent?: string): [number, number] | null {
  const words = (accent || "").replace(NB, " ").trim().split(/\s+/).filter(Boolean);
  const lower = line.replace(NB, " ").toLowerCase();
  for (let n = words.length; n > 0; n--) {
    const phrase = words.slice(0, n).join(" ");
    if (n < words.length && phrase.length < 4) break;
    const i = lower.indexOf(phrase.toLowerCase());
    if (i >= 0) return [i, i + phrase.length];
  }
  return null;
}

function PhraseLine({ line, accent }: { line: string; accent?: string }) {
  const range = accentRange(line, accent);
  // Words with their positions. No-break spaces (lib/format.ts → typeset) keep a word with the next one.
  const words: { start: number; end: number }[] = [];
  for (const m of line.matchAll(/[^ ]+/g)) words.push({ start: m.index!, end: m.index! + m[0].length });
  const inAccent = (w: { start: number; end: number }) => !!range && w.start < range[1] && w.end > range[0];

  const groups: { start: number; end: number }[] = [];
  let prev: { start: number; end: number } | null = null;
  for (const w of words) {
    const first = line.slice(w.start, w.end).split("\u00a0")[0];
    const prevText = prev ? line.slice(prev.start, prev.end) : "";
    const startsPhrase =
      !prev ||
      (inAccent(w) && !inAccent(prev)) ||
      (!inAccent(w) && PHRASE_START.test(first)) ||
      /[,:;–—]$/.test(prevText) ||
      /^[–—]$/.test(first);
    if (startsPhrase) groups.push({ start: w.start, end: w.end });
    else groups[groups.length - 1].end = w.end;
    prev = w;
  }

  return (
    <>
      {groups.map((g, i) => {
        const text = line.slice(g.start, g.end);
        if (range && g.start < range[1] && g.end > range[0]) {
          const a = Math.max(range[0], g.start) - g.start;
          const b = Math.min(range[1], g.end) - g.start;
          const highlighted = <span className="phrase">{text.slice(0, a)}<span className="grad-text">{text.slice(a, b)}</span></span>;
          const rest = text.slice(b);
          // The highlighted words and the words after them stay together where they fit ("textile and garment business").
          // On phones the words after may move to the next line, so a narrow screen never leaves one word alone.
          return (
            <Fragment key={g.start}>
              {i > 0 && " "}
              {rest.trim() ? <span className="phrase phrase-lead">{highlighted}{rest}</span> : highlighted}
            </Fragment>
          );
        }
        return (
          <Fragment key={g.start}>
            {i > 0 && " "}
            <span className="phrase">{text}</span>
          </Fragment>
        );
      })}
    </>
  );
}

/** Heading with highlighted words, laid out in phrases (see Phrases). */
export function Accent({ text, accent }: { text: string; accent?: string }) {
  return <Phrases text={text} accent={accent} />;
}

/** Compact linked row with icon, as used for "Works well with" in the approved design. */
export function ProductRow({ href, title, icon }: { href: string; title: string; icon?: Feature["icon"] }) {
  return (
    <Link href={href} className="card" style={{ padding: "14px 16px", flexDirection: "row", alignItems: "center", gap: 14, color: "var(--ink)", fontWeight: 700 }}>
      <span className="ico" style={{ width: 40, height: 40, borderRadius: 11 }}><Icon name={icon ?? "layers"} size={20} /></span>
      <span style={{ flex: 1 }}>{title}</span><Arrow />
    </Link>
  );
}
