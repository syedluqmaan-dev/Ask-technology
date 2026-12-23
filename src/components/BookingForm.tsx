"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { getAttribution, trackLead } from "./Consent";
import { Turnstile } from "./Turnstile";
import { CountryCity } from "./CountryCity";
import { workEmailError } from "@/lib/workEmail";

const SLOTS = ["10:00 am", "11:30 am", "2:00 pm", "3:30 pm", "5:00 pm"];
const ZONES = [
  { label: "India (IST)", country: "India" },
  { label: "Bangladesh (BST)", country: "Bangladesh" },
  { label: "UAE (GST)", country: "United Arab Emirates" },
  { label: "UK (GMT)", country: "United Kingdom" },
];
const BUSINESS = ["Apparel manufacturer", "Exporter", "Buying house", "Fashion brand or retailer", "Textile mill"];
const STEPS = ["Products", "Date & time", "Your details"];

/** Next eight working days (Mon–Sat), starting tomorrow. Sunday is skipped. */
function nextDays(n = 8) {
  const out: Date[] = [];
  const d = new Date();
  while (out.length < n) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0) out.push(new Date(d));
  }
  return out;
}

/** Google Calendar link for the requested slot, so the visitor can hold the time. */
function calendarLink(day: Date | undefined, slot: string, products: string) {
  if (!day) return "";
  const m = slot.match(/(\d+):(\d+)\s*(am|pm)/i);
  if (!m) return "";
  let h = Number(m[1]) % 12;
  if (m[3].toLowerCase() === "pm") h += 12;
  const start = new Date(day);
  start.setHours(h, Number(m[2]), 0, 0);
  const end = new Date(start.getTime() + 30 * 60000);
  const f = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const q = new URLSearchParams({ action: "TEMPLATE", text: "TARGET 360 demo with ASK Technology", dates: `${f(start)}/${f(end)}`, details: `Products: ${products}. Our team will confirm the time and send the joining link.` });
  return `https://calendar.google.com/calendar/render?${q}`;
}

type Mod = { slug: string; shortName: string };

/** Three-step demo booking: products → date and time → details. Each request is saved as a lead and emailed to sales. */
export function BookingForm({ products, phone }: { products: Mod[]; phone: string }) {
  const MODULES = [...products.map((p) => ({ id: p.slug, label: p.shortName })), { id: "ai-solution", label: "AI Solution" }, { id: "full-suite", label: "Not sure yet, show me everything" }];
  const params = useSearchParams();
  const pre = params.get("product");
  const top = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [mods, setMods] = useState<string[]>(pre && MODULES.some((m) => m.id === pre) ? [pre] : []);
  const [days, setDays] = useState<Date[]>([]);
  const [day, setDay] = useState<number | null>(null);
  const [slot, setSlot] = useState<number | null>(null);
  const [zone, setZone] = useState(0);
  const [hint, setHint] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "err">("idle");
  const [error, setError] = useState("");
  const [token, setToken] = useState("");

  useEffect(() => setDays(nextDays()), []);

  const modLabels = MODULES.filter((m) => mods.includes(m.id)).map((m) => m.label);
  const productText = modLabels.join(", ") || "TARGET 360";
  const dateLabel = useMemo(() => (day !== null && days[day] ? days[day].toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" }) : ""), [days, day]);
  const zoneShort = ZONES[zone].label.match(/\((.+)\)/)?.[1] ?? "";
  const when = day !== null && slot !== null ? `${dateLabel} · ${SLOTS[slot]} ${zoneShort}` : "";

  function go(n: number) {
    setHint("");
    setStep(n);
    // Bring the start of the form into view on phones after each step.
    requestAnimationFrame(() => top.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  }

  function next() {
    if (step === 0 && mods.length === 0) return setHint("Choose at least one product, or “Not sure yet”.");
    if (step === 1 && day === null) return setHint("Choose a date for your demo.");
    if (step === 1 && slot === null) return setHint("Choose a time that suits you.");
    go(step + 1);
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (step < 2) return next();
    if (day === null || slot === null) return go(1);
    const data = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<string, string>;
    const emailErr = workEmailError(data.email || "");
    if (emailErr) return setHint(emailErr);
    if ((data.company || "").trim().length < 2) return setHint("Enter your company name.");
    setHint("");
    setState("sending");
    try {
      const res = await fetch("/api/forms/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          type: "demo",
          country: data.country || ZONES[zone].country,
          product: productText,
          preferredSlot: `${days[day]?.toISOString().slice(0, 10)} ${SLOTS[slot]} ${ZONES[zone].label}`,
          page: location.pathname,
          turnstile: token,
          source: getAttribution(),
        }),
      });
      const out = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(out.error || "");
      trackLead("generate_lead", { form_type: "demo", product: productText });
      setState("done");
      requestAnimationFrame(() => top.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
    } catch (err) {
      setError((err as Error).message);
      setState("err");
    }
  }

  if (state === "done") {
    const cal = slot !== null ? calendarLink(day !== null ? days[day] : undefined, SLOTS[slot], productText) : "";
    return (
      <div ref={top} className="form bk-done" role="status">
        <span className="bk-done-ico" aria-hidden="true">✓</span>
        <h2 className="h3">Your demo is requested</h2>
        <p className="bk-when">{when}</p>
        <p className="body">{productText}</p>
        <p className="sub" style={{ marginTop: 14 }}>We&apos;ve emailed you a confirmation. A product specialist will confirm the time and send the joining link by email and WhatsApp, usually within a few working hours.</p>
        <div className="btn-row" style={{ justifyContent: "center", marginTop: 24 }}>
          {cal && <a className="btn btn-primary" href={cal} target="_blank" rel="noopener">Add to Google Calendar</a>}
          <Link className="btn btn-ghost" href="/products">Explore the products</Link>
        </div>
      </div>
    );
  }

  return (
    <div ref={top} className="bk">
      <ol className="bk-progress" aria-label="Booking steps">
        {STEPS.map((s, i) => (
          <li key={s} className={i < step ? "done" : i === step ? "on" : undefined} aria-current={i === step ? "step" : undefined}>
            <span className="bk-dot">{i < step ? "✓" : i + 1}</span>
            <span className="bk-name">{s}</span>
          </li>
        ))}
      </ol>

      <form className="form bk-card" onSubmit={submit} noValidate={step < 2}>
        {step === 0 && (
          <fieldset className="bk-step">
            <legend className="step-title">Which products would you like to see?</legend>
            <p className="bk-help">Pick one or more. We&apos;ll tailor the demo to them.</p>
            <div className="bk-options" role="group" aria-label="Products">
              {MODULES.map((m) => {
                const on = mods.includes(m.id);
                return (
                  <button type="button" key={m.id} className="bk-opt" aria-pressed={on} onClick={() => { setHint(""); setMods(on ? mods.filter((x) => x !== m.id) : [...mods, m.id]); }}>
                    <span className="bk-check" aria-hidden="true">{on ? "✓" : ""}</span>{m.label}
                  </button>
                );
              })}
            </div>
          </fieldset>
        )}

        {step === 1 && (
          <fieldset className="bk-step">
            <legend className="step-title">When suits you?</legend>
            <p className="bk-help">A 30-minute live demo, online.</p>
            <label className="bk-zone">
              <span>Time zone</span>
              <select value={zone} onChange={(e) => setZone(Number(e.target.value))}>
                {ZONES.map((z, i) => <option key={z.label} value={i}>{z.label}</option>)}
              </select>
            </label>
            <p className="bk-sub">Date</p>
            <div className="bk-days" role="group" aria-label="Date">
              {days.map((d, i) => (
                <button type="button" key={d.toISOString()} className="bk-day" aria-pressed={day === i} onClick={() => { setHint(""); setDay(i); }}>
                  <small>{d.toLocaleDateString("en-IN", { weekday: "short" })}</small>
                  <strong>{d.getDate()}</strong>
                  <small>{d.toLocaleDateString("en-IN", { month: "short" })}</small>
                </button>
              ))}
            </div>
            <p className="bk-sub">Time</p>
            <div className="bk-slots" role="group" aria-label="Time">
              {SLOTS.map((s, i) => (
                <button type="button" key={s} className="bk-slot" aria-pressed={slot === i} onClick={() => { setHint(""); setSlot(i); }}>{s}</button>
              ))}
            </div>
          </fieldset>
        )}

        {step === 2 && (
          <fieldset className="bk-step">
            <legend className="step-title">Where should we send the invite?</legend>
            <div className="bk-recap">
              <div><b>{when}</b><span>{productText}</span></div>
              <button type="button" className="bk-edit" onClick={() => go(1)}>Change</button>
            </div>
            <div className="fields bk-fields">
              <label className="fld"><span>Full name <span className="req" aria-hidden="true">*</span></span><input name="name" autoComplete="name" required minLength={2} /></label>
              <label className="fld"><span>Company email <span className="req" aria-hidden="true">*</span></span><input name="email" type="email" autoComplete="email" inputMode="email" placeholder="name@yourcompany.com" required /></label>
              <label className="fld"><span>Phone or WhatsApp <span className="req" aria-hidden="true">*</span></span><input name="phone" type="tel" autoComplete="tel" inputMode="tel" required /></label>
              <label className="fld"><span>Company name <span className="req" aria-hidden="true">*</span></span><input name="company" autoComplete="organization" required minLength={2} /></label>
              {/* Starts on the country of the chosen time zone. */}
              <CountryCity key={zone} defaultCountry={ZONES[zone].country} />
              <label className="fld full">Business type
                <select name="businessType" defaultValue={BUSINESS[0]}>
                  {BUSINESS.map((b) => <option key={b}>{b}</option>)}
                </select>
              </label>
            </div>
            <div className="hp" aria-hidden="true"><label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
            <label className="fld-check">
              <input type="checkbox" name="consent" value="yes" required />
              <span>I agree that ASK Technology may contact me about this demo, as described in the <Link href="/privacy-policy">privacy policy</Link>.</span>
            </label>
            <Turnstile onToken={setToken} />
          </fieldset>
        )}

        {hint && <p className="form-msg err" role="alert">{hint}</p>}
        {state === "err" && <p className="form-msg err" role="alert">{error || `The booking could not be sent. Please call ${phone}.`}</p>}

        <div className="bk-actions">
          {step > 0 ? <button type="button" className="btn btn-ghost" onClick={() => go(step - 1)}>Back</button> : <span />}
          <button className="btn btn-primary" type="submit" disabled={state === "sending"}>
            {step < 2 ? "Continue" : state === "sending" ? "Booking…" : "Confirm my demo"}
          </button>
        </div>
      </form>
      <p className="bk-trust">Free · 30 minutes · No obligation<br />Prefer to talk? <a href={`tel:${phone.replace(/[^\d+]/g, "")}`}>Call {phone}</a></p>
    </div>
  );
}
