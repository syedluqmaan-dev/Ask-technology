"use client";

import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import { getAttribution, trackLead } from "./Consent";
import { Turnstile } from "./Turnstile";
import { CountryCity } from "./CountryCity";
import { workEmailError } from "@/lib/workEmail";

const Download = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 20h14" /></svg>
);

/**
 * Download brochure button for product pages. It opens a short contact form in a pop-up; the details are saved
 * as a lead (type Brochure download, with the product) and then the PDF opens.
 */
export function BrochureButton({ url, product, className = "btn btn-ghost" }: { url: string; product: string; className?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [state, setState] = useState<"idle" | "sending" | "ok">("idle");
  const [error, setError] = useState("");
  const [token, setToken] = useState("");
  const [open, setOpen] = useState(false);
  const onToken = useCallback((t: string) => setToken(t), []);

  function show() {
    setOpen(true);
    setError("");
    // Wait a frame so the dialog is in the page before it opens.
    requestAnimationFrame(() => dialog.current?.showModal());
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<string, string>;
    if ((data.name || "").trim().length < 2) return setError("Enter your name.");
    const emailErr = workEmailError(data.email || "");
    if (emailErr) return setError(emailErr);
    if (!/^[+\d][\d\s()-]{6,19}$/.test((data.phone || "").trim())) return setError("Enter a valid phone number.");
    if ((data.company || "").trim().length < 2) return setError("Enter your company name.");
    if (!data.country?.trim()) return setError("Choose your country.");
    if ((data.city || "").trim().length < 2) return setError("Choose or type your city.");
    if (!data.consent) return setError("Tick the box so we can send you the brochure.");
    setError("");
    setState("sending");
    try {
      const res = await fetch("/api/forms/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, type: "brochure", product: `${product} brochure`, page: location.pathname, turnstile: token, source: getAttribution() }),
      });
      const out = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(out.error || "Please try again.");
      trackLead("generate_lead", { form_type: "brochure" });
      setState("ok");
      window.open(url, "_blank", "noopener");
    } catch (err) {
      setError((err as Error).message);
      setState("idle");
    }
  }

  return (
    <>
      <button type="button" className={className} onClick={show}>Download brochure <Download /></button>
      {open && (
        <dialog
          ref={dialog}
          className="modal"
          aria-labelledby="brochure-modal-title"
          onClose={() => setOpen(false)}
          onClick={(e) => { if (e.target === e.currentTarget) dialog.current?.close(); }}
        >
          <div className="modal-box modal-form">
            <button type="button" className="modal-x" onClick={() => dialog.current?.close()} aria-label="Close">×</button>
            <p className="eyebrow">Brochure</p>
            <h2 className="h3" id="brochure-modal-title">Get the {product} brochure</h2>
            {state === "ok" ? (
              <div className="form-msg ok" role="status">
                Thank you. The brochure is opening in a new tab. If it did not open,{" "}
                <a href={url} target="_blank" rel="noopener noreferrer">open the brochure here</a>.
              </div>
            ) : (
              <>
                <p className="body" style={{ margin: "6px 0 18px" }}>Tell us where to reach you and the brochure opens straight away.</p>
                <form className="brochure-form" onSubmit={submit} noValidate>
                  <label className="fld"><span>Name <span className="req" aria-hidden="true">*</span></span><input name="name" autoComplete="name" required /></label>
                  <label className="fld"><span>Company email <span className="req" aria-hidden="true">*</span></span><input name="email" type="email" autoComplete="email" inputMode="email" placeholder="name@yourcompany.com" required /></label>
                  <label className="fld"><span>Phone <span className="req" aria-hidden="true">*</span></span><input name="phone" type="tel" autoComplete="tel" required /></label>
                  <label className="fld"><span>Company <span className="req" aria-hidden="true">*</span></span><input name="company" autoComplete="organization" required /></label>
                  <CountryCity />
                  <div className="hp" aria-hidden="true"><label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
                  <label className="fld-check full">
                    <input type="checkbox" name="consent" value="yes" />
                    <span>Send me the brochure. ASK Technology may contact me about {product}, as described in the <Link href="/privacy-policy">privacy policy</Link>.</span>
                  </label>
                  <Turnstile onToken={onToken} />
                  <button className="btn btn-primary full" type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending…" : <>Get the brochure <Download /></>}</button>
                  {error && <p className="form-msg err full" role="alert">{error}</p>}
                </form>
              </>
            )}
          </div>
        </dialog>
      )}
    </>
  );
}
