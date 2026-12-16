import Link from "next/link";
import { notFound } from "next/navigation";
import { LeadForm } from "@/components/LeadForm";
import { Reveal } from "@/components/Reveal";
import { Accent, Crumbs, FaqSection, splitHeading } from "@/components/ui";
import { Arrow, Check, Icon } from "@/components/Icon";

import { Img } from "@/components/Img";
import { JsonLd } from "@/components/JsonLd";
import { BrochureButton } from "@/components/BrochureButton";
import { getDemoPage, getProduct, getProducts, getSettings, shapeOf } from "@/lib/cms";
import { buildMetadata } from "@/lib/seo";
import { areaId, productPage, softwareApp } from "@/lib/schema";
import { products as builtIn } from "@/content/products";
import { Lightbox, ZoomImage } from "@/components/Lightbox";

export const revalidate = 86400; // Once a day; publishing in the CMS refreshes pages at once (afterChange hook).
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
  const [s, cms, all, demo] = await Promise.all([getSettings(), getProduct(slug), getProducts(), getDemoPage()]);
  if (!cms) notFound();

  // A picture uploaded in the CMS wins; otherwise the old site's picture from the built-in product data is used
  // (matched by title, then by position). The brochure is the one shared by every product page (Site settings →
  // Product page brochure) unless this product has its own in the CMS.
  const local = builtIn.find((x) => x.slug === slug);
  const pick = <T extends { title: string; image?: string }>(list: T[] | undefined, own: T[] | undefined) =>
    list?.map((x, i) => ({ ...x, image: x.image || own?.find((o) => o.title === x.title)?.image || own?.[i]?.image }));
  const p = {
    ...cms,
    stepsImage: cms.stepsImage || local?.stepsImage,
    stepsImageAlt: cms.stepsImage ? cms.stepsImageAlt : local?.stepsImageAlt,
    features: pick(cms.features, local?.features) ?? [],
    benefits: pick(cms.benefits, local?.benefits),
    keyFeatures: cms.keyFeatures || local?.keyFeatures,
    brochureUrl: cms.brochureUrl || s.productBrochure,
  };
  const heading = p.heroTitle || p.name;
  // "Name – sentence": the name on its own big line, the sentence smaller under it (same as the home page).
  const lines = splitHeading(heading);

  return (
    <>
      <section className="page-hero product-hero">
        <div className="wrap">
          <Crumbs s={s} items={[{ name: "Products", path: "/products" }, { name: p.name, path: `/products/${p.slug}` }]} />
          <div className="split wide-r">
            <div>
              <p className="eyebrow">{p.brand}</p>
              {lines ? (
                <h1 className={`h1 h1-split${lines[0].length > 16 ? " brand-long" : ""}`}>
                  <span className="h1-brand"><Accent text={lines[0]} accent={p.heroAccent} /></span>
                  <span className="sr-only"> – </span>
                  <span className="h1-sub"><Accent text={lines[1]} accent={p.heroAccent} /></span>
                </h1>
              ) : (
                <h1 className={`h1${heading.length > 40 ? " h1-long" : ""}`} style={heading.length > 40 ? undefined : { fontSize: "clamp(34px,4.4vw,56px)" }}><Accent text={heading} accent={p.heroAccent} /></h1>
              )}
              {p.heroText && <p className="lead" style={{ marginTop: 18 }}>{p.heroText}</p>}
              <div className="btn-row" style={{ marginTop: 30 }}>
                <Link className="btn btn-primary" href={`/book-a-demo?product=${p.slug}`}>Book demo <Arrow /></Link>
                {p.brochureUrl && <BrochureButton url={p.brochureUrl} product={p.brand} />}
              </div>
            </div>
            <div className="hero-shot">
              <ZoomImage src={p.image} alt={`${p.brand} dashboard`} caption={`${p.brand} dashboard`} group="hero" priority width={1600} height={1000} sizes="(max-width: 900px) 90vw, 560px" />
            </div>
          </div>
        </div>
      </section>

      <section className="section overview" aria-labelledby="overview-title">
        <div className="wrap">
          <Reveal className="overview-card">
            <p className="eyebrow">Overview</p>
            <h2 className="sr-only" id="overview-title">About {p.brand}</h2>
            <p className="product-intro">{p.intro}</p>
          </Reveal>
        </div>
      </section>

      {p.keyFeatures && p.keyFeatures.length > 0 && (
        <section className="section" aria-labelledby="key-title">
          <div className="wrap">
            <Reveal className="section-head center"><h2 className="h2" id="key-title">Key Features</h2></Reveal>
            <div className="grid g3 stack-m key-feats">
              {p.keyFeatures.map((k, i) => (
                <Reveal key={k.title} className="card" delay={(i % 3) * 70}>
                  <Img src={k.image} alt="" width={56} height={56} sizes="56px" />
                  <h3 className="h3">{k.title}</h3>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {p.stepsTitle && p.stepsImage && (
        <section className="section" id="how" aria-labelledby="flow-title">
          <div className="wrap">
            <Reveal className="section-head center"><h2 className="h2" id="flow-title">Functional Flow</h2></Reveal>
            <Reveal className="flow-frame">
              <ZoomImage src={p.stepsImage} alt={p.stepsImageAlt || p.stepsTitle} caption={p.stepsTitle} group="flow" {...shapeOf(p.stepsImage)} sizes="(max-width: 1240px) 92vw, 1112px" />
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
                    ? <ZoomImage src={f.image} alt={`${p.shortName}: ${f.title}`} caption={f.title} group="areas" width={1200} height={900} sizes="(max-width: 900px) 84vw, 500px" />
                    : <span className="ico"><Icon name={f.icon ?? "layers"} /></span>}
                </div>
              </Reveal>
            ))}
          </div>
          {p.brochureUrl && (
            <div className="area-cta">
              <BrochureButton url={p.brochureUrl} product={p.brand} className="btn btn-primary" />
              <Link className="btn btn-ghost" href={`/book-a-demo?product=${p.slug}`}>Book demo <Arrow /></Link>
            </div>
          )}
        </div>
      </section>

      {p.benefits && p.benefits.length > 0 && (
        <section className="section" aria-labelledby="benefits-title">
          <div className="wrap">
            <Reveal className="section-head center"><p className="eyebrow">Business Benefits</p><h2 className="h2" id="benefits-title">Unlocking Business Advantages</h2></Reveal>
            <div className={`grid g${p.benefits.length === 4 ? 4 : 3} stack-m benefits`}>
              {p.benefits.map((b, i) => (
                <Reveal key={b.title} className="card benefit" delay={(i % 3) * 70}>
                  {b.image && <Img src={b.image} alt="" width={64} height={64} sizes="64px" />}
                  <h3 className="h3">{b.title}</h3>
                  <p className="body">{b.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {p.roles && p.roles.length > 0 && (
        <section className="section" aria-labelledby="roles-title">
          <div className="wrap">
            <Reveal className="section-head center"><p className="eyebrow">Business Benefits</p><h2 className="h2" id="roles-title">{p.rolesTitle || "Unlocking Business Advantages"}</h2></Reveal>
            <div className="grid g2 stack-m roles">
              {p.roles.map((r) => (
                <Reveal key={r.title} className="card">
                  <h3 className="h3">{r.title}</h3>
                  <ul className="ticklist">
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
            <Img src={demo.productFormImage || "/images/legacy/erp/Demo-amico.webp"} alt="" width={420} height={420} sizes="420px" style={{ maxWidth: 420, width: "100%", height: "auto" }} />
          </Reveal>
          <LeadForm type="product" products={all.map((x) => ({ slug: x.slug, name: x.name }))} defaultProduct={p.name} phone={s.phone} email={s.email} />
        </div>
      </section>

      <FaqSection s={s} faqs={p.faqs} title="Frequently Asked Questions" />

      <JsonLd data={softwareApp(s, p)} />
      <JsonLd data={productPage(s, p)} />
      <Lightbox />
    </>
  );
}
