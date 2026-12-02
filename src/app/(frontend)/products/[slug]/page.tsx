import Link from "next/link";
import { notFound } from "next/navigation";
import { LeadForm } from "@/components/LeadForm";
import { Reveal } from "@/components/Reveal";
import { Crumbs, FaqSection } from "@/components/ui";
import { Arrow, Check, Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { Brochure } from "@/components/Brochure";
import { getProduct, getProducts, getSettings } from "@/lib/cms";
import { buildMetadata } from "@/lib/seo";
import { softwareApp } from "@/lib/schema";

export const revalidate = 3600;
export const dynamicParams = true;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getProducts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const p = await getProduct((await params).slug);
  if (!p) return {};
  return buildMetadata({
    title: p.seo.title || `${p.name} | ASK Technology`,
    description: p.seo.description || p.answer,
    path: `/products/${p.slug}`,
    image: p.seo.image || p.image,
    noindex: p.seo.noindex,
    keywords: p.keywords,
  });
}

/**
 * Product page. At the client's request the copy follows the product pages on the old asktek.net word for word
 * (title, subtitle, intro, functional flow, functional areas, business benefits, FAQs, demo request),
 * laid out in the new site's style with the new screenshots.
 */
export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const [s, p, all] = await Promise.all([getSettings(), getProduct(slug), getProducts()]);
  if (!p) notFound();
  const heading = p.heroTitle || p.name;

  // Functional areas with a screenshot are shown in a zigzag; the rest as cards below it.
  const shots = (p.reports?.items ?? []).filter((r) => r.image);
  const shown = new Set(shots.map((r) => r.title));
  const cards = p.features.filter((f) => !shown.has(f.title));

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Crumbs s={s} items={[{ name: "Products", path: "/products" }, { name: p.name, path: `/products/${p.slug}` }]} />
          <div className="split wide-r">
            <div>
              <p className="eyebrow">{p.brand}</p>
              <h1 className="h1" style={{ fontSize: heading.length > 40 ? "clamp(32px,3.4vw,46px)" : "clamp(36px,4.4vw,56px)" }}>{heading}</h1>
              {p.heroText && <p className="lead" style={{ marginTop: 20 }}>{p.heroText}</p>}
              {p.tags && p.tags.length > 0 && (
                <ul className="tag-row" aria-label="Key features" style={{ marginTop: 22 }}>{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
              )}
              <div className="btn-row" style={{ marginTop: 30 }}>
                <Link className="btn btn-primary" href={`/book-a-demo?product=${p.slug}`}>Book a demo <Arrow /></Link>
                <Link className="btn btn-ghost" href="#features">Functional areas</Link>
              </div>
            </div>
            <div className="hero-shot">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt={p.image.startsWith("/images/products/") ? `${p.brand} dashboard` : `${p.brand} on laptop, tablet and phone`} fetchPriority="high" />
            </div>
          </div>
        </div>
      </section>

      <section className="section sm">
        <div className="wrap">
          <Reveal className="section-head" style={{ marginBottom: 0 }}><p className="sub">{p.intro}</p></Reveal>
        </div>
      </section>

      {p.stepsTitle && ((p.steps && p.steps.length > 0) || p.stepsImage) && (
        <section className="section bg-tint" id="how">
          <div className="wrap">
            <Reveal className="section-head"><p className="eyebrow">Functional flow</p><h2 className="h2">{p.stepsTitle}</h2>{p.stepsLead && <p className="sub">{p.stepsLead}</p>}</Reveal>
            {p.stepsImage ? (
              <Reveal className="workflow-img">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <a href={p.stepsImage} target="_blank" rel="noopener" aria-label="Open the full-size diagram"><img src={p.stepsImage} alt={p.stepsImageAlt || p.stepsTitle} loading="lazy" /></a>
              </Reveal>
            ) : (
              <Reveal as="ol" className="fflow">
                {p.steps!.map((x, i) => <li key={x}><span className="n">{i + 1}</span>{x}</li>)}
              </Reveal>
            )}
          </div>
        </section>
      )}

      <section className="section" id="features">
        <div className="wrap">
          <Reveal className="section-head"><p className="eyebrow">{p.brand}</p><h2 className="h2">Functional Areas</h2></Reveal>
          {shots.length > 0 && (
            <div className="reports" style={{ marginBottom: cards.length ? 88 : 0 }}>
              {shots.map((r, i) => (
                <div key={r.title} className={`split report${i % 2 ? " flip" : ""}`}>
                  <Reveal>
                    <h3 className="h3 report-title">{r.title}</h3>
                    <p className="sub" style={{ marginTop: 10 }}>{r.text}</p>
                  </Reveal>
                  <Reveal delay={100} className="browser">
                    <div className="browser-bar" aria-hidden="true"><i /><i /><i /><span>{p.shortName} · {r.title}</span></div>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={r.image} alt={r.imageAlt || r.title} loading="lazy" />
                  </Reveal>
                </div>
              ))}
            </div>
          )}
          {cards.length > 0 && (
            <div className="grid g3 stack-m">
              {cards.map((f, i) => (
                <Reveal key={f.title} className="feat" delay={(i % 3) * 70}>
                  <span className="ico"><Icon name={f.icon ?? "layers"} /></span>
                  <h3>{f.title}</h3>
                  <p className="body">{f.text}</p>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {p.benefits && p.benefits.length > 0 && (
        <section className="section bg-tint">
          <div className="wrap">
            <Reveal className="section-head"><p className="eyebrow">Business benefits</p><h2 className="h2">Unlocking Business Advantages</h2></Reveal>
            <div className={`grid g${p.benefits.length === 4 ? 4 : 3} stack-m`}>
              {p.benefits.map((b, i) => (
                <Reveal key={b.title} className="card" delay={(i % 3) * 70}><h3 className="h3" style={{ fontSize: 18 }}>{b.title}</h3><p className="body" style={{ marginTop: 8 }}>{b.text}</p></Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {p.roles && p.roles.length > 0 && (
        <section className="section bg-tint">
          <div className="wrap">
            <Reveal className="section-head"><p className="eyebrow">Business benefits</p><h2 className="h2">{p.rolesTitle || "Unlocking Business Advantages"}</h2></Reveal>
            <div className="grid g2 stack-m">
              {p.roles.map((r) => (
                <Reveal key={r.title} className="card">
                  <h3 className="h3" style={{ fontSize: 19 }}>{r.title}</h3>
                  <ul className="ticklist" style={{ marginTop: 14 }}>
                    {r.points.map((x) => {
                      const [t, ...rest] = x.split(": ");
                      return <li key={x}><Check /><span>{rest.length ? <><b>{t}</b>: {rest.join(": ")}</> : x}</span></li>;
                    })}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {s.brochure && <Brochure {...s.brochure} />}

      <FaqSection s={s} faqs={p.faqs} title="Frequently Asked Questions" />

      <section className="section bg-tint" id="demo">
        <div className="wrap split top">
          <Reveal>
            <p className="eyebrow">Book demo</p>
            <h2 className="h2">Request a Demo Today</h2>
            <p className="sub" style={{ margin: "18px 0 32px" }}>Experience Our Garment Solutions</p>
          </Reveal>
          <LeadForm type="product" products={all.map((x) => ({ slug: x.slug, name: x.name }))} defaultProduct={p.name} phone={s.phone} email={s.email} />
        </div>
      </section>

      <JsonLd data={softwareApp(s, p)} />
    </>
  );
}
