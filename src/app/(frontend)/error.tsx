"use client";

import Link from "next/link";
import { useEffect } from "react";

/** Friendly fallback if a page fails to load, with a retry. */
export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <section className="section" style={{ textAlign: "center" }}>
      <div className="wrap">
        <p className="kicker">Something went wrong</p>
        <h1 className="h1" style={{ fontSize: 40 }}>This page did not load</h1>
        <p className="sub mt-m">Please try again. If it keeps happening, our team is one message away.</p>
        <div className="btn-row mt-l" style={{ justifyContent: "center" }}>
          <button className="btn btn-primary" type="button" onClick={() => retry()}>Try again</button>
          <Link className="btn btn-ghost" href="/">Home page</Link>
          <Link className="btn btn-ghost" href="/contact">Contact us</Link>
        </div>
      </div>
    </section>
  );
}
