import Link from "next/link";
import { notFound } from "next/navigation";
import { LeadForm } from "@/components/LeadForm";
import { Reveal } from "@/components/Reveal";
import { Crumbs, FaqSection } from "@/components/ui";
import { Arrow, Check, Icon } from "@/components/Icon";

/** Small download arrow for the brochure buttons. */
const Download = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 20h14" /></svg>
);
import { JsonLd } from "@/components/JsonLd";
import { getProduct, getProducts, getSettings } from "@/lib/cms";
import { buildMetadata } from "@/lib/seo";
import { areaId, productPage, softwareApp } from "@/lib/schema";
import { products as builtIn } from "@/content/products";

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
 * Product page. At the client's request it follows the product pages on the old asktek.net section by section,
 * with the same text and pictures: title and subtitle, intro, functional flow chart, functional areas (each with
 * its picture), business benefits, demo request and FAQs. Only the styling is the new site's.
 */
export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const [s, cms, all] = await Promise.all([getSettings(), getProduct(slug), getProducts()]);
  if (!cms) notFound();

  // The CMS holds the text; the old site's pictures live with the built-in product data.
  const local = builtIn.find((x) => x.slug === slug);
  const pick = <T extends { title: string; image?: string }>(list: T[] | undefined, own: T[] | undefined) =>
    list?.map((x, i) => ({ ...x, image: x.image || own?.find((o) => o.title === x.title)?.image || own?.[i]?.image }));
  const p = {
    ...cms,
    stepsImage: local?.stepsImage || cms.stepsImage,
    stepsImageAlt: local?.stepsImageAlt || cms.stepsImageAlt,
    features: pick(cms.features, local?.features) ?? [],
    benefits: pick(cms.benefits, local?.benefits),
    keyFeatures: local?.keyFeatures,
    brochureUrl: local?.brochureUrl,
  };
  const heading = p.heroTitle || p.name;

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Crumbs s={s} items={[{ name: "Products", path: "/products" }, { name: p.name, path: `/products/${p.slug}` }]} />
          <div className="split wide-r">
            <div>
              <h1 className="h1" style={{ fontSize: heading.length > 40 ? "clamp(32px,3.4vw,46px)" : "clamp(36px,4.4vw,56px)" }}>{heading}</h1>
              {p.heroText && <p className="lead" style={{ marginTop: 20 }}>{p.heroText}</p>}
              <div className="btn-row" style={{ marginTop: 30 }}>
                <Link className="btn btn-primary" href={`/book-a-demo?product=${p.slug}`}>Book demo <Arrow /></Link>
                {p.brochureUrl && <a className="btn btn-ghost" href={p.brochureUrl} target="_blank" rel="noopener" download>Download brochure <Download /></a>}
              </div>
            </div>
            <div className="hero-shot">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt={`${p.brand} dashboard`} fetchPriority="high" />
            </div>
          </div>
        </div>
      </section>

      <section className="section sm">
        <div className="wrap">
          <Reveal className="section-head" style={{ marginBottom: 0 }}><h2 className="sr-only">About {p.brand}</h2><p className="sub product-intro">{p.intro}</p></Reveal>
        </div>
      </section>

      {p.keyFeatures && p.keyFeatures.length > 0 && (
        <section className="section bg-tint">
          <div className="wrap">
            <Reveal className="section-head"><h2 className="h2">Key Features</h2></Reveal>
            <div className="grid g3 stack-m key-feats">
              {p.keyFeatures.map((k, i) => (
                <Reveal key={k.title} className="card" delay={(i % 3) * 70}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={k.image} alt="" width={64} height={64} loading="lazy" />
                  <h3 className="h3">{k.title}</h3>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {p.stepsTitle && p.stepsImage && (
        <section className="section" id="how">
          <div className="wrap">
            <Reveal className="section-head"><h2 className="h2">{p.stepsTitle}</h2></Reveal>
            <Reveal className="workflow-img">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <a href={p.stepsImage} target="_blank" rel="noopener" aria-label="Open the full-size chart"><img src={p.stepsImage} alt={p.stepsImageAlt || p.stepsTitle} loading="lazy" /></a>
            </Reveal>
          </div>
        </section>
      )}

      <section className="section bg-tint areas" id="features" aria-labelledby="areas-title">
        <div className="wrap">
          <Reveal className="area-head">
            <h2 className="area-pill" id="areas-title">Functional Areas</h2>
          </Reveal>
          <Reveal as="nav" className="area-nav" aria-label={`${p.brand} functional areas`}>
            {p.features.map((f) => <a key={f.title} href={`#${areaId(f.title)}`}>{f.title}</a>)}
          </Reveal>
          <div className="area-list">
            {p.features.map((f, i) => (
              <Reveal as="article" key={f.title} id={areaId(f.title)} className={`area-row${i % 2 ? " flip" : ""}`}>
                <div className="area-text">
                  <span className="area-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="area-title">{f.title}</h3>
                  <p className="area-body">{f.text}</p>
                </div>
                <div className="area-img">
                  {f.image
                    // eslint-disable-next-line @next/next/no-img-element
                    ? <img src={f.image} alt={`${p.shortName}: ${f.title}`} loading="lazy" decoding="async" />
                    : <span className="ico"><Icon name={f.icon ?? "layers"} /></span>}
                </div>
              </Reveal>
            ))}
          </div>
          {p.brochureUrl && (
            <div className="area-cta">
              <a className="btn btn-primary" href={p.brochureUrl} target="_blank" rel="noopener" download>Download brochure <Download /></a>
              <Link className="btn btn-ghost" href={`/book-a-demo?product=${p.slug}`}>Book demo <Arrow /></Link>
            </div>
          )}
        </div>
      </section>

      {p.benefits && p.benefits.length > 0 && (
        <section className="section">
          <div className="wrap">
            <Reveal className="section-head"><p className="eyebrow">Business Benefits</p><h2 className="h2">Unlocking Business Advantages</h2></Reveal>
            <div className={`grid g${p.benefits.length === 4 ? 4 : 3} stack-m`}>
              {p.benefits.map((b, i) => (
                <Reveal key={b.title} className="card benefit" delay={(i % 3) * 70}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {b.image && <img src={b.image} alt="" width={56} height={56} loading="lazy" />}
                  <h3 className="h3" style={{ fontSize: 18 }}>{b.title}</h3>
                  <p className="body" style={{ marginTop: 8 }}>{b.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {p.roles && p.roles.length > 0 && (
        <section className="section">
          <div className="wrap">
            <Reveal className="section-head"><p className="eyebrow">Business Benefits</p><h2 className="h2">{p.rolesTitle || "Unlocking Business Advantages"}</h2></Reveal>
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

      <section className="section bg-tint" id="demo">
        <div className="wrap split top">
          <Reveal>
            <p className="eyebrow">Book Demo</p>
            <h2 className="h2">Request a Demo Today</h2>
            <p className="sub" style={{ margin: "18px 0 24px" }}>Experience Our Garment Solutions</p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/legacy/erp/Demo-amico.webp" alt="" loading="lazy" style={{ maxWidth: 420, width: "100%" }} />
          </Reveal>
          <LeadForm type="product" products={all.map((x) => ({ slug: x.slug, name: x.name }))} defaultProduct={p.name} phone={s.phone} email={s.email} />
        </div>
      </section>

      <FaqSection s={s} faqs={p.faqs} title="Frequently Asked Questions" />

      <JsonLd data={softwareApp(s, p)} />
      <JsonLd data={productPage(s, p)} />
    </>
  );
}
