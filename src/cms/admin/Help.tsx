"use client";

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { useAuth } from "@payloadcms/ui";

/**
 * CMS help for ASK's team: a Help button on every screen (how-to topics, each with a link to the right screen),
 * and a short guided tour that starts by itself on the first visit to the dashboard. The tour can be replayed from Help.
 */

const TOUR_KEY = "ask-cms-tour-v1";

type Step = { target?: string; title: string; text: string };

const steps: Step[] = [
  { title: "Welcome to the ASK Technology CMS 👋", text: "This is where you change everything on asktek.net: text, pictures, products, articles, customer stories and settings. This 1-minute tour shows you around." },
  { target: ".nav", title: "The menu", text: "Every part of the website is here, grouped by topic: Website pages, Products, Customers, Blog, Leads and Settings. You only see the parts your account can edit." },
  { target: ".ask-quick", title: "Quick actions", text: "One click to write an article, upload an image, add a client logo, a testimonial or a job." },
  { target: ".ask-stats", title: "Today at a glance", text: "New leads, demos and articles. Click a number to open the list." },
  { target: ".ask-apps-card", title: "Every section", text: "Shortcuts to each part of the website. Home page, Products and Testimonials are the ones you will use most." },
  { title: "How editing works", text: "Open an item and change it. Live preview shows it on phone, tablet and laptop as you type. Save draft keeps it private. Publish changes puts it on the website within seconds." },
  { target: ".ask-help-btn", title: "Help is always here", text: "Click Help on any screen for step-by-step answers, or to play this tour again." },
];

type Topic = { q: string; steps: string[]; href?: string; cta?: string };

const topics: Topic[] = [
  { q: "Change text or a picture on a page", steps: ["Open Website pages and choose the page, e.g. Home page.", "Change the text or upload a new picture.", "Click Live preview to check it on phone, tablet and laptop.", "Click Publish changes. The website updates within seconds. Save draft keeps changes private."], href: "/admin/globals/home-page", cta: "Open Home page" },
  { q: "Home page numbers (20+, 50+, 100+…)", steps: ["Open Home page → Hero.", "Edit Numbers under the client logos (up to 4).", "Publish changes."], href: "/admin/globals/home-page", cta: "Open Home page" },
  { q: "Big heading with a smaller line under it", steps: ["Write the heading as: Name – sentence (a dash with spaces), e.g. Target 360 HRMS – HR & Payroll Solutions.", "The part before the dash shows big; the rest shows smaller under it.", "In Gradient words in the heading, copy the words that should be blue, e.g. HR & Payroll.", "Works on the Home page hero and every product page (Products → Page heading)."], href: "/admin/collections/products", cta: "Open Products" },
  { q: "Product logo on the home page cards", steps: ["Open Products and choose the product.", "Upload Product logo (a wide PNG, SVG or WebP with a transparent or white background).", "Publish changes. The logo replaces the icon on the home page card."], href: "/admin/collections/products", cta: "Open Products" },
  { q: "Brochure behind Download brochure", steps: ["One brochure for all product pages: Site settings → Trust and brochure → Product page brochure. Upload a PDF (up to 5 MB) or paste a link.", "A product with its own brochure (Products → Brochure) uses that one instead.", "Visitors fill in a short form first; each download arrives in Leads."], href: "/admin/globals/site-settings", cta: "Open Site settings" },
  { q: "Customer video links (YouTube)", steps: ["Open Customers → Testimonials and choose the customer.", "Paste their YouTube link in YouTube video link. The Watch video button then plays it on the page.", "Without a link, the button opens the YouTube channel.", "The channel link beside the heading: Home page → Proof → Testimonials."], href: "/admin/collections/testimonials", cta: "Open Testimonials" },
  { q: "Write an article", steps: ["Blog → Articles → Create new.", "Add the title, a two-sentence summary, the cover image (it shows on the Insights cards) and the text.", "SEO tab: title under 60 characters, description 120–155 characters.", "Choose the category and date on the right, then Publish."], href: "/admin/collections/posts/create", cta: "Write an article" },
  { q: "Add a client logo", steps: ["Customers → Client logos → Create new.", "Upload the logo and describe it, e.g. Saturn Textiles logo.", "Tick Show on home page, set Order (lower shows first), then Publish."], href: "/admin/collections/clients/create", cta: "Add a client logo" },
  { q: "Follow up a lead", steps: ["Leads and enquiries → Leads.", "Open the lead to see name, company, phone, email, message and the page it came from.", "Update Status as you go and add notes. Each new lead is also emailed to sales."], href: "/admin/collections/leads", cta: "Open Leads" },
  { q: "Redirect an old link or hide a page from Google", steps: ["Redirect: Settings → Redirects → Create new. From is the old address (starting with /), To is the new one.", "Hide from Google: open the page, SEO tab, tick Hide from Google, publish."], href: "/admin/collections/redirects", cta: "Open Redirects" },
];

export function Help({ children }: { children?: ReactNode }) {
  const { user } = useAuth();
  const pathname = usePathname() || "";
  const [panel, setPanel] = useState(false);
  const [tour, setTour] = useState(-1);
  const [open, setOpen] = useState<number | null>(0);

  // First visit to the dashboard: start the tour once (remembered in this browser).
  useEffect(() => {
    if (!user) return;
    const onDash = pathname === "/admin" || pathname === "/admin/";
    if (!onDash) return;
    try {
      if (localStorage.getItem(TOUR_KEY)) return;
    } catch {
      return;
    }
    const t = window.setTimeout(() => setTour(0), 700);
    return () => window.clearTimeout(t);
  }, [user, pathname]);

  const endTour = useCallback(() => {
    setTour(-1);
    try { localStorage.setItem(TOUR_KEY, "done"); } catch { /* private window */ }
  }, []);

  const startTour = () => {
    setPanel(false);
    if (pathname !== "/admin" && pathname !== "/admin/") {
      try { localStorage.removeItem(TOUR_KEY); } catch { /* ignore */ }
      window.location.href = "/admin";
      return;
    }
    setTour(0);
  };

  return (
    <>
      {children}
      {user && (
        <>
          <button type="button" className="ask-help-btn" onClick={() => setPanel((v) => !v)} aria-expanded={panel} aria-controls="ask-help-panel">
            <span aria-hidden="true">?</span> Help
          </button>
          {panel && <HelpPanel topics={topics} open={open} setOpen={setOpen} onClose={() => setPanel(false)} onTour={startTour} />}
          {tour >= 0 && <Tour step={tour} setStep={setTour} onEnd={endTour} />}
        </>
      )}
    </>
  );
}

function HelpPanel({ topics, open, setOpen, onClose, onTour }: { topics: Topic[]; open: number | null; setOpen: (i: number | null) => void; onClose: () => void; onTour: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.focus();
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [onClose]);
  return (
    <div id="ask-help-panel" className="ask-help-panel" role="dialog" aria-label="Help" tabIndex={-1} ref={ref}>
      <div className="ask-help-head">
        <div>
          <b>How can we help?</b>
          <small>Step-by-step answers for everyday tasks.</small>
        </div>
        <button type="button" className="ask-help-x" onClick={onClose} aria-label="Close help">×</button>
      </div>
      <button type="button" className="ask-help-tour" onClick={onTour}>▶ Take the tour again</button>
      <ul className="ask-help-list">
        {topics.map((t, i) => (
          <li key={t.q} className={open === i ? "open" : undefined}>
            <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
              <span>{t.q}</span><span aria-hidden="true">{open === i ? "–" : "+"}</span>
            </button>
            {open === i && (
              <div className="ask-help-body">
                <ol>{t.steps.map((s) => <li key={s}>{s}</li>)}</ol>
                {t.href && <a href={t.href} className="ask-help-go">{t.cta || "Open"} →</a>}
              </div>
            )}
          </li>
        ))}
      </ul>
      <p className="ask-help-foot">Still stuck? Ask your website team at <a href="https://www.ariartech.com/" target="_blank" rel="noopener">Ariar Technology</a>.</p>
    </div>
  );
}

type Box = { top: number; left: number; width: number; height: number } | null;

function findTarget(sel?: string): HTMLElement | null {
  if (!sel) return null;
  const el = document.querySelector<HTMLElement>(sel);
  if (!el) return null;
  const r = el.getBoundingClientRect();
  return r.width > 0 && r.height > 0 ? el : null;
}

function Tour({ step, setStep, onEnd }: { step: number; setStep: (n: number) => void; onEnd: () => void }) {
  const s = steps[step];
  const [box, setBox] = useState<Box>(null);
  const next = useRef<HTMLButtonElement>(null);

  // Highlight the step's part of the screen; steps whose part is not on screen show in the middle.
  useLayoutEffect(() => {
    const el = findTarget(s.target);
    if (el) el.scrollIntoView({ block: "nearest" });
    const measure = () => {
      const t = findTarget(s.target);
      if (!t) return setBox(null);
      const r = t.getBoundingClientRect();
      const pad = 6;
      setBox({ top: Math.max(r.top - pad, 4), left: Math.max(r.left - pad, 4), width: Math.min(r.width + pad * 2, window.innerWidth - 8), height: Math.min(r.height + pad * 2, window.innerHeight - 8) });
    };
    measure();
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", measure, true);
    return () => { window.removeEventListener("resize", measure); window.removeEventListener("scroll", measure, true); };
  }, [s.target]);

  useEffect(() => {
    next.current?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onEnd();
      if (e.key === "ArrowRight") step < steps.length - 1 ? setStep(step + 1) : onEnd();
      if (e.key === "ArrowLeft" && step > 0) setStep(step - 1);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [step, setStep, onEnd]);

  // Card beside the highlight when there is room, else under it, else centred.
  let card: React.CSSProperties = { top: "50%", left: "50%", transform: "translate(-50%, -50%)" };
  if (box) {
    const w = 340, vw = window.innerWidth, vh = window.innerHeight;
    if (box.left + box.width + w + 24 < vw && box.width < vw * 0.5) card = { top: Math.min(Math.max(box.top, 16), vh - 260), left: box.left + box.width + 16 };
    else if (box.top + box.height + 220 < vh) card = { top: box.top + box.height + 14, left: Math.min(Math.max(box.left, 16), vw - w - 16) };
    else if (box.top > 240) card = { top: box.top - 14, left: Math.min(Math.max(box.left, 16), vw - w - 16), transform: "translateY(-100%)" };
  }
  const last = step === steps.length - 1;

  return (
    <div className="ask-tour" role="dialog" aria-modal="true" aria-labelledby="ask-tour-title">
      {box ? <div className="ask-tour-spot" style={box} /> : <div className="ask-tour-dim" />}
      <div className="ask-tour-card" style={card}>
        <span className="ask-tour-count">{step + 1} of {steps.length}</span>
        <b id="ask-tour-title">{s.title}</b>
        <p>{s.text}</p>
        <div className="ask-tour-actions">
          <button type="button" className="ask-tour-skip" onClick={onEnd}>{last ? "Close" : "Skip tour"}</button>
          <span>
            {step > 0 && <button type="button" className="ask-tour-back" onClick={() => setStep(step - 1)}>Back</button>}
            <button type="button" className="ask-tour-next" ref={next} onClick={() => (last ? onEnd() : setStep(step + 1))}>{last ? "Done" : "Next"}</button>
          </span>
        </div>
      </div>
    </div>
  );
}
