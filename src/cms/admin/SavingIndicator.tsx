"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type Phase = "idle" | "busy" | "done";

/** Background calls the CMS makes on its own; they are not something the editor is waiting for. */
const QUIET = /\/(refresh-token|payload-preferences|logout|access|me|payload-locked-documents)(\/|\?|$)/;

/** The method the server acts on. Payload sends some reads (relationship and upload pickers) as POST with this header set to GET. */
function realMethod(input: RequestInfo | URL, init?: RequestInit): string {
  const method = (init?.method || (input instanceof Request ? input.method : "GET")).toUpperCase();
  const headers = new Headers(init?.headers || (input instanceof Request ? input.headers : undefined));
  return (headers.get("X-Payload-HTTP-Method-Override") || method).toUpperCase();
}

function labelFor(url: string, method: string, body: unknown): string | null {
  if (!url.includes("/api/") || method === "GET" || method === "HEAD" || method === "OPTIONS") return null;
  if (QUIET.test(url)) return null;
  // Autosave runs every few seconds while typing; the CMS already shows "Saving… / Last saved" for it.
  if (url.includes("autosave=true")) return null;
  if (url.includes("/users/login")) return "Signing in…";
  if (method === "DELETE") return "Deleting…";
  let text = "";
  if (typeof body === "string") text = body;
  else if (typeof FormData !== "undefined" && body instanceof FormData) {
    if (body.get("file") instanceof Blob) return "Uploading…";
    const p = body.get("_payload");
    text = typeof p === "string" ? p : "";
  }
  if (/"_status"\s*:\s*"published"/.test(text)) return "Publishing…";
  if (url.includes("draft=true")) return "Saving draft…";
  return "Saving…";
}

/**
 * Wraps every CMS screen. While a save, publish, upload or delete is on its way to the server it shows a
 * clear "Saving…" card with a spinner and a progress bar, and keeps the page from being clicked twice.
 * After a slow few seconds it tells the editor it is still working; when it finishes it shows "Done".
 */
export function SavingIndicator({ children }: { children?: ReactNode }) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [label, setLabel] = useState("Saving…");
  const [slow, setSlow] = useState(false);
  const pending = useRef(0);
  const slowTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const doneTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    const original = window.fetch;
    const wrapped: typeof fetch = async (input, init) => {
      const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
      const method = realMethod(input, init);
      const text = labelFor(url, method, init?.body);
      if (!text) return original(input, init);

      pending.current += 1;
      clearTimeout(doneTimer.current);
      setLabel(text);
      setPhase("busy");
      if (pending.current === 1) {
        setSlow(false);
        clearTimeout(slowTimer.current);
        slowTimer.current = setTimeout(() => setSlow(true), 6000);
      }
      let ok = false;
      try {
        const res = await original(input, init);
        ok = res.ok;
        return res;
      } finally {
        pending.current = Math.max(0, pending.current - 1);
        if (pending.current === 0) {
          clearTimeout(slowTimer.current);
          setSlow(false);
          if (ok) {
            setPhase("done");
            doneTimer.current = setTimeout(() => setPhase("idle"), 1400);
          } else {
            // The CMS shows its own error message; just get out of the way.
            setPhase("idle");
          }
        }
      }
    };
    window.fetch = wrapped;
    return () => {
      if (window.fetch === wrapped) window.fetch = original;
      clearTimeout(slowTimer.current);
      clearTimeout(doneTimer.current);
    };
  }, []);

  return (
    <>
      {children}
      {phase !== "idle" && (
        <div className={`ask-saving ask-saving--${phase}`} role="status" aria-live="polite">
          {phase === "busy" && <div className="ask-saving__bar" />}
          {phase === "busy" && <div className="ask-saving__shield" />}
          <div className="ask-saving__card">
            {phase === "busy" ? <span className="ask-saving__spin" aria-hidden /> : <span className="ask-saving__tick" aria-hidden>✓</span>}
            <span>
              <strong>{phase === "busy" ? label : "Done"}</strong>
              {phase === "busy" && <small>{slow ? "Still working, please don’t close this page." : "Please wait a moment."}</small>}
            </span>
          </div>
        </div>
      )}
    </>
  );
}
