"use client";

import { useEffect } from "react";

/**
 * Makes the website's pictures hard to save (client request): no right-click menu ("Save image as…",
 * "Copy image") and no dragging a picture out, on every image of every page. Long-press "Save to Photos" on
 * phones is stopped in globals.css (-webkit-touch-callout). Right-click still works on text and links.
 * Screenshots and the browser's developer tools cannot be blocked by any website.
 */
export function ImageGuard() {
  useEffect(() => {
    const isPicture = (t: EventTarget | null) =>
      t instanceof Element && !!t.closest("img, picture, video, svg image, [data-protect]");
    const block = (e: Event) => {
      if (isPicture(e.target)) e.preventDefault();
    };
    document.addEventListener("contextmenu", block);
    document.addEventListener("dragstart", block);
    return () => {
      document.removeEventListener("contextmenu", block);
      document.removeEventListener("dragstart", block);
    };
  }, []);
  return null;
}
