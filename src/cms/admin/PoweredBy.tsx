"use client";

import type { ReactNode } from "react";

/** Wraps every CMS screen (including sign-in) and adds a slim fixed credit bar at the bottom. */
export function PoweredBy({ children }: { children?: ReactNode }) {
  return (
    <>
      {children}
      <div className="ask-powered" role="contentinfo">
        Powered by{" "}
        <a href="https://www.ariartech.com/" target="_blank" rel="noopener">
          Ariar Technology
        </a>
      </div>
    </>
  );
}
