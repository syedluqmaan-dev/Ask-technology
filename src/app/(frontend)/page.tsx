import Link from "next/link";
import { ClientLogos } from "@/components/ClientLogos";
import { DemoBand } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { HeroVideo } from "@/components/HeroVideo";
import { Accent, CaseCard, FaqSection, logoLookup, splitHeading, Phrases, TwoLines } from "@/components/ui";
import { Arrow, Icon } from "@/components/Icon";
import { Img } from "@/components/Img";
import { JsonLd } from "@/components/JsonLd";
import { Testimonials } from "@/components/Testimonials";
import { InlineCta } from "@/components/InlineCta";
import { Brochure } from "@/components/Brochure";
import { getCaseStudies, getClients, getHome, getProducts, getSettings, getTestimonials, shapeOf } from "@/lib/cms";
import { buildMetadata } from "@/lib/seo";
import { itemList } from "@/lib/schema";
import { telHref } from "@/lib/format";

export const revalidate = 86400; // Once a day; publishing in the CMS refreshes pages at once (afterChange hook).

const LIFECYCLE = ["Enquiry", "Costing", "Sampling", "Production", "QC", "Shipment"];

export async function generateMetadata() {
  const h = await getHome();
  return buildMetadata({
    title: h.seo.title,
    description: h.seo.description,
    path: "/",
    image: h.seoImage,
    noindex: h.noindex,
    keywords: ["garment ERP software", "apparel ERP", "textile ERP", "buying house software", "garment inspection software", "operation bulletin software", "apparel PLM"],
  });
}

export default async function HomePage() {
  const [h, s, products, cases, clients, testimonials] = await Promise.all([
    getHome(), getSettings(), getProducts(), getCaseStudies(), getClients(), getTestimonials(),
  ]);
  const productBy = (slug: string) => products.find((p) => p.slug === slug);
  // The timeline under the hero shows the hero ticks (CMS → Home page → Ticks under the buttons), in order.
  const stages = h.heroPoints.length >= 2 ? h.heroPoints.slice(0, 6) : LIFECYCLE;
  const logo = logoLookup(clients);
  // A dash between the product name and the sentence splits the hero heading into two lines.
  const heroLines = splitHeading(h.heroTitle);
  // Numbers under the client logos: Home page in the CMS, else Site settings → Headline numbers.
  const stats = h.stats.length ? h.stats : s.stats;
  const youtube = h.testimonialsLink.url || s.social.find((x) => x.label === "YouTube")?.url || "";
  const featured = cases.filter((c) => c.featured).slice(0, 3);
  const stories = featured.length >= 3 ? featured : cases.slice(0, 3);

  return (
    <>
      {/* 1. Attention: H1 with the main keyword, one promise, two actions. */}
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <Link className="pill" href={h.heroPill.href}><span>New</span>{h.heroPill.label} <Arrow /></Link>
            {/* "Product name – sentence": the name on its own big line, the sentence on a smaller line under it, both in the H1. */}
            {heroLines ? (
              <h1 className="h1 h1-split">
                <span className="h1-brand"><Accent text={heroLines[0]} accent={h.heroAccent} /></span>
                <span className="sr-only"> – </span>
                <span className="h1-sub"><TwoLines text={heroLines[1]} accent={h.heroAccent} /></span>
              </h1>
            ) : (
              <h1 className={`h1${h.heroTitle.length > 80 ? " long xlong" : h.heroTitle.length > 48 ? " long" : ""}`}><Accent text={h.heroTitle} accent={h.heroAccent} /></h1>
            )}
            <p className="lead">{h.heroLead}</p>
            <div className="btn-row" style={{ marginTop: 36 }}>
              <Link className="btn btn-primary" href={h.heroPrimary.href}>{h.heroPrimary.label} <Arrow /></Link>
              <Link className="btn btn-ghost" href={h.heroSecondary.href}>{h.heroSecondary.label}</Link>
            </div>
            {h.heroNote && s.phone && (
              <p className="hero-note">{h.heroNote} <a href={telHref(s.phone)}>{s.phone}</a></p>
            )}
          </div>
          <div className="hero-visual">
            <HeroVideo src={h.heroVideo} poster={h.heroPoster} />
          </div>
        </div>
        {/* The seam: one stitched thread through every stage of an order. */}
        <div className="wrap">
          <div className={`seam n${stages.length}`} style={{ "--n": stages.length } as React.CSSProperties}>
            <div className="seam-line" aria-hidden="true"><span className="seam-run"><i /></span></div>
            <ol aria-label="Why teams choose TARGET 360">
              {stages.map((stage, i) => (
                <li key={stage} style={{ "--i": i } as React.CSSProperties} className={i === stages.length - 1 ? "done" : undefined}>
                  <span className="seam-node" aria-hidden="true"><span className="seam-check" /></span>
                  <span className="seam-label">{stage}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 2. Trust at a glance: who uses it, and the numbers. */}
      <ClientLogos clients={clients} title={h.clientsTitle || undefined} />

      {stats.length > 0 && (
        <section className="section">
          <div className="wrap">
            <Reveal className={`stats${stats.length === 3 ? " r3" : ""}`}>
              {stats.map((x) => <div key={x.label}><strong className="grad-text">{x.value}</strong><span>{x.label}</span></div>)}
            </Reveal>
          </div>
        </section>
      )}

      {/* 3. Solution: the Target Suite, opened by a 40–60 word direct answer that search and AI assistants can quote. */}
      <section className="section" id="products">
        <div className="wrap">
          <Reveal className="section-head center">
            <p className="eyebrow chapter"><span>01</span>{h.routeEyebrow || "The solution"}</p>
            <h2 className="h2"><Phrases text={h.routeTitle} /></h2>
            {h.routeLead && <p className="sub">{h.routeLead}</p>}
          </Reveal>
          {/* Target Suite bento: the first product is the flagship (large gradient card with its screen), the rest sit in a grid beside it.
              The "More product cards" from the CMS follow the flow in the same card style. Each card shows its product's logo when one is set. */}
          {(() => {
            const cards = [
              ...h.route.map((j) => ({ ...j, href: "", p: productBy(j.product) })),
              ...h.across.map((x) => ({ stage: x.title, headline: x.headline, tag: x.tag, text: x.text, icon: x.icon, href: x.href, p: productBy(x.href.replace(/^\/products\//, "").replace(/\/$/, "")) })),
            ];
            const rest = cards.length - 1;
            // Desktop: the flagship spans at most two rows with up to four cards beside it; any further cards fill rows of three under it.
            const beside = Math.min(rest, 4);
            const extra = rest - beside;
            return (
              <ol className="suite" style={{ "--rows": Math.max(1, Math.ceil(beside / 2)) } as React.CSSProperties}>
                {cards.map((j, i) => {
                  const p = j.p;
                  const href = j.href || (p ? `/products/${p.slug}` : "/products");
                  const flagship = i === 0;
                  // The last card stretches so no row has a gap: on desktop (beside the flagship, or in the rows of three under it)
                  // and on tablet (two columns, flagship on its own row).
                  const last = !flagship && i === cards.length - 1;
                  const lg = !last ? "" : extra === 0 ? (beside % 2 === 1 ? " lg-wide" : "") : extra % 3 === 1 ? " lg-full" : extra % 3 === 2 ? " lg-wide" : "";
                  const md = last && rest % 2 === 1 ? " md-wide" : "";
                  return (
                    <Reveal as="li" key={j.stage} delay={i * 70} className={`suite-card${flagship ? " flagship" : ""}${lg}${md}`}>
                      <Link href={href} aria-label={`${j.stage}: ${j.headline || p?.tagline || ""}`}>
                        <span className="suite-top">
                          {p?.logo ? (
                            <span className="suite-logo"><Img src={p.logo} alt={`${j.stage} logo`} width={300} height={100} sizes="150px" /></span>
                          ) : (
                            <span className="suite-ico"><Icon name={j.icon} size={flagship ? 24 : 20} /></span>
                          )}
                          {j.tag && <span className="suite-tag">{j.tag}</span>}
                          <span className="suite-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                        </span>
                        <span className="suite-name">{j.stage}</span>
                        <span className="suite-head">{j.headline || p?.tagline}</span>
                        <span className="suite-text">{j.text}</span>
                        {flagship && p?.image && (
                          <span className="suite-shot">
                            <Img src={p.image} alt="" {...shapeOf(p.image)} sizes="(max-width: 640px) 84vw, (max-width: 1100px) 50vw, 400px" />
                          </span>
                        )}
                        {(lg || md) && p?.image && (
                          <span className="suite-side" aria-hidden="true">
                            <Img src={p.image} alt="" {...shapeOf(p.image)} sizes="(max-width: 1100px) 45vw, 540px" />
                          </span>
                        )}
                        <span className="suite-go">Explore {j.stage} <Arrow /></span>
                      </Link>
                    </Reveal>
                  );
                })}
              </ol>
            );
          })()}
        </div>
      </section>

      {/* 4. Differentiator: AI inside the ERP. */}
      <section className="section bg-tint" id="ai">
        <div className="wrap split ai-split">
          <Reveal>
            <p className="eyebrow chapter"><span>02</span>The intelligence</p>
            <h2 className="h2"><Phrases text={h.aiTitle} /></h2>
            <p className="sub" style={{ margin: "18px 0 30px" }}>{h.aiLead}</p>
            {/* On phones these become a list of cards. */}
            <div className="grid g2 ai-points" style={{ gap: "24px 28px" }}>
              {h.aiPoints.map((f, i) => (
                <div key={f.title} className="ai-pt" style={{ display: "flex", gap: 14, "--i": i } as React.CSSProperties}>
                  <span className="ico" style={{ width: 42, height: 42, borderRadius: 12 }}><Icon name={f.icon ?? "spark"} size={20} /></span>
                  <div><h3 style={{ fontSize: 16.5, fontWeight: 700, marginBottom: 4 }}>{f.title}</h3><p className="body" style={{ fontSize: 15 }}>{f.text}</p></div>
                </div>
              ))}
            </div>
            <Link className="btn btn-ghost" style={{ marginTop: 36 }} href="/ai-solution">Explore AI Solution <Arrow /></Link>
          </Reveal>
          <Reveal delay={120}>
            <div className="card" style={{ padding: 26, boxShadow: "var(--shadow-lg)", borderRadius: 24 }} role="img" aria-label="Asking TARGET 360 AI which orders are at risk">
              <div style={{ display: "flex", alignItems: "center", gap: 10, paddingBottom: 16, borderBottom: "1px solid #E2E9F3" }}>
                <span className="ico grad" style={{ width: 34, height: 34, borderRadius: 10 }}><Icon name="spark" size={18} /></span>
                <b style={{ fontFamily: "var(--font-head)" }}>Ask TARGET 360 AI</b>
              </div>
              <p style={{ alignSelf: "flex-end", maxWidth: "82%", margin: "18px 0 14px", background: "#F3F8FE", borderRadius: "14px 14px 4px 14px", padding: "12px 16px", fontSize: 14.5 }}>
                Which orders are at risk of missing their ship date this month?
              </p>
              <div style={{ border: "1px solid #E2E9F3", borderRadius: "14px 14px 14px 4px", padding: 16, fontSize: 14.5 }}>
                <b>3 orders need attention</b>
                <p className="body" style={{ margin: "6px 0 12px", fontSize: 14.5 }}>Sewing output is behind plan on these styles. Moving operators to the next free line recovers time.</p>
                {[["KW-2055 Tee", "2 days behind", "#FFF4E8", "#B4540A"], ["WV-1190 Shirt", "1 day behind", "#FFF4E8", "#B4540A"], ["KW-2061 Polo", "Watch", "#F3F8FE", "#2C3E9E"]].map(([a, b, bg, c]) => (
                  <div key={a} style={{ display: "flex", justifyContent: "space-between", padding: "10px 12px", background: bg, borderRadius: 8, fontSize: 13.5, marginTop: 8 }}><b>{a}</b><b style={{ color: c }}>{b}</b></div>
                ))}
              </div>
              <div style={{ display: "flex", gap: 8, marginTop: 14, padding: "8px 8px 8px 16px", border: "1px solid #C9D3E3", borderRadius: 12, alignItems: "center", fontSize: 14, color: "#5B6680" }}>
                <span style={{ flex: 1 }}>Convert this techpack into a BOM…</span>
                <span className="ico grad" style={{ width: 36, height: 36, borderRadius: 9 }}><Arrow color="#fff" /></span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Why ASK: editorial layout. Intro and the real rollout steps on the left, six numbered reasons on the right. */}
      <section className="section" id="why-ask">
        <div className="wrap why">
          <div className="why-aside">
            <Reveal>
              <p className="eyebrow chapter"><span>03</span>Why ASK Technology</p>
              <h2 className="h2"><Phrases text={h.whyTitle} /></h2>
              {h.whyLead && <p className="sub why-lead">{h.whyLead}</p>}
            </Reveal>
          </div>
          <ol className="why-list">
            {h.why.map((w, i) => (
              <Reveal as="li" key={w.title} delay={(i % 2) * 60} style={{ "--i": i } as React.CSSProperties}>
                <span className="why-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{w.title}</h3>
                  <p>{w.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. Decision point: talk to a specialist. */}
      <InlineCta />

      {/* 7. Proof: customer stories, founder's word, testimonials (hidden until real quotes exist). */}
      <section className="section bg-tint" id="case-studies">
        <div className="wrap">
          <Reveal className="head-row">
            <div>
              <p className="eyebrow chapter"><span>04</span>The proof</p>
              <h2 className="h2"><Phrases text={h.storiesTitle} /></h2>
            </div>
            <Link className="btn btn-ghost" href="/case-studies">All {cases.length} stories <Arrow /></Link>
          </Reveal>
          <div className="grid g3">
            {stories.map((c, i) => <Reveal key={c.slug} delay={i * 80} style={{ display: "grid" }}><CaseCard c={c} logo={logo(c.client)} /></Reveal>)}
          </div>
          {h.ceoQuote && (
            <Reveal as="figure" className="quote" style={{ marginTop: 32 }}>
              <blockquote>{h.ceoQuote}</blockquote>
              <figcaption><b>{h.ceoName}</b> · {h.ceoRole}</figcaption>
            </Reveal>
          )}
        </div>
      </section>

      <Testimonials items={testimonials.filter((t) => t.home)} title={h.testimonialsTitle} link={h.testimonialsLink.show ? { label: h.testimonialsLink.label, url: youtube } : undefined} videos={youtube} />

      {/* 8. Brochure (hidden until a PDF is set). */}
      {s.brochure && <Brochure {...s.brochure} />}

      {/* 9. Objections: FAQ with FAQPage structured data, right before the final call to action. */}
      <FaqSection s={s} faqs={h.faqs} title={h.faqTitle} />

      {/* 10. Action. */}
      <DemoBand title={h.ctaTitle} text={h.ctaText} />
      <JsonLd data={itemList(s, "TARGET 360 products", products.map((p) => ({ name: p.name, path: `/products/${p.slug}` })))} />
    </>
  );
}
