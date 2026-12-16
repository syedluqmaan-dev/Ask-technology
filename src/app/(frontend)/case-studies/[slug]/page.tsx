import Link from "next/link";
import { notFound } from "next/navigation";
import { DemoBand } from "@/components/Footer";
import { CaseCard, Crumbs, logoLookup, Phrases } from "@/components/ui";
import { Arrow, Check, Icon, productIcon } from "@/components/Icon";
import { Img } from "@/components/Img";
import { JsonLd } from "@/components/JsonLd";
import { getCaseStudies, getCaseStudy, getClients, getProducts, getSettings } from "@/lib/cms";
import { buildMetadata } from "@/lib/seo";
import { caseStudyArticle } from "@/lib/schema";
import { fmtDate } from "@/lib/format";

export const revalidate = 86400; // Once a day; publishing in the CMS refreshes pages at once (afterChange hook).
export const dynamicParams = true;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getCaseStudies()).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props) {
  const c = await getCaseStudy((await params).slug);
  if (!c) return {};
  return buildMetadata({ title: c.seo.title || c.title, description: c.seo.description || c.about, path: `/case-studies/${c.slug}`, image: c.seo.image || c.image, noindex: c.seo.noindex, type: "article", publishedTime: c.date });
}

export default async function CasePage({ params }: Props) {
  const { slug } = await params;
  const [s, c, all, products, clients] = await Promise.all([getSettings(), getCaseStudy(slug), getCaseStudies(), getProducts(), getClients()]);
  if (!c) notFound();
  const p = products.find((x) => x.slug === c.product);
  const lookup = logoLookup(clients);
  const logo = lookup(c.client);
  const more = all.filter((x) => x.slug !== c.slug && x.product === c.product).slice(0, 3);

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Crumbs s={s} items={[{ name: "Customer stories", path: "/case-studies" }, { name: c.client, path: `/case-studies/${c.slug}` }]} />
          <div className="split wide-l">
            <div>
              <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", marginBottom: 18 }}>
                <span className="badge">{c.productLabel}</span>
                <time className="small" dateTime={c.date}>{fmtDate(c.date)}</time>
                {c.location && <span className="small">· {c.location}</span>}
              </div>
              <h1 className="h1" style={{ fontSize: "clamp(32px,3.8vw,50px)" }}><Phrases text={c.title} /></h1>
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 28 }}>
                {logo && <Img src={logo} alt={`${c.client} logo`} width={64} height={64} sizes="64px" style={{ width: 64, height: 64, objectFit: "contain", borderRadius: 14, border: "1px solid var(--line)", background: "#fff", padding: 6 }} />}
                <b style={{ fontSize: 17 }}>{c.client}</b>
              </div>
            </div>
            <div className="hero-shot">
              {c.image && <Img src={c.image} alt={`${c.client} customer story`} width={1600} height={900} priority sizes="(max-width: 900px) 90vw, 500px" style={{ objectFit: "cover" }} />}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split top wide-l case-body">
          <article className="article">
            <h2 style={{ marginTop: 0 }}>About {c.client}</h2>
            <p>{c.about}</p>
            {c.challenges.length > 0 && (
              <>
                <h2>The challenge</h2>
                <ul className="ticklist" style={{ fontSize: 16.5, paddingLeft: 0 }}>
                  {c.challenges.map((x) => <li key={x}><span style={{ width: 8, height: 8, borderRadius: 4, background: "#B4540A", marginTop: 9, flex: "none" }} />{x}</li>)}
                </ul>
              </>
            )}
            {c.impact.length > 0 && (
              <>
                <h2>The impact with {p?.brand ?? "TARGET 360"}</h2>
                <ul className="ticklist" style={{ fontSize: 16.5, paddingLeft: 0 }}>
                  {c.impact.map((x) => <li key={x}><Check />{x}</li>)}
                </ul>
              </>
            )}
          </article>
          {/* The numbers close the story: full width under it on desktop, right after the text on phones and tablets. */}
          {c.results && c.results.length > 0 && (
            <section className="case-results" aria-labelledby="results-title">
              <h2 className="h3" id="results-title">The results</h2>
              <div className={`stats r${Math.min(c.results.length, 4)}`}>
                {c.results.map((r) => <div key={r.label}><strong className="grad-text">{r.value}</strong><span>{r.label}</span></div>)}
              </div>
            </section>
          )}
          {/* The side column is as tall as the story text; its cards stick only inside it, so they never slide over the results. */}
          <aside className="case-side">
            <div className="case-side-in">
            {p && (
              <Link href={`/products/${p.slug}`} className="card" style={{ gap: 12 }}>
                <span className="ico"><Icon name={productIcon[p.slug] ?? "layers"} /></span>
                <b style={{ fontSize: 17 }}>{p.name}</b>
                <span className="body">{p.tagline}</span>
                <span className="link">Explore {p.shortName} <Arrow /></span>
              </Link>
            )}
            <div className="card" style={{ background: "linear-gradient(140deg,#4560D0,#1C97DD)", color: "#fff", border: 0, gap: 12 }}>
              <b style={{ fontSize: 18 }}>Get results like {c.client}</b>
              <span style={{ color: "rgba(255,255,255,.9)", fontSize: 15 }}>A live demo on a workflow like yours.</span>
              <Link className="btn btn-white btn-sm" href={`/book-a-demo?product=${c.product}`} style={{ alignSelf: "flex-start" }}>Book a demo</Link>
            </div>
            </div>
          </aside>
        </div>
      </section>

      {more.length > 0 && (
        <section className="section bg-tint">
          <div className="wrap">
            <div className="head-row"><h2 className="h2">More stories</h2><Link className="btn btn-ghost" href="/case-studies">All stories <Arrow /></Link></div>
            <div className="grid g3">{more.map((x) => <div key={x.slug} style={{ display: "grid" }}><CaseCard c={x} logo={lookup(x.client)} /></div>)}</div>
          </div>
        </section>
      )}

      <DemoBand />
      <JsonLd data={caseStudyArticle(s, c)} />
    </>
  );
}
