"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Img, resized } from "./Img";

/**
 * Image preview with zoom.
 *
 * <ZoomImage> shows a picture with a "Preview" button. Clicking it opens <Lightbox> (mounted once per page):
 * a full-screen viewer with zoom buttons, mouse-wheel and pinch zoom, drag to pan, double-click / double-tap
 * to zoom, previous / next within the same group (arrows, keys, swipe) and Esc to close.
 */

type Item = { src: string; full: string; alt: string; caption: string };
const OPEN = "lightbox:open";
const MIN = 1;
const MAX = 5;

/** Bigger file for the viewer when one exists (legacy pictures have a "-full" version). */
export const fullSize = (src: string) => (src.startsWith("/images/legacy/") && !src.includes("-full.") ? src.replace(/\.webp$/, "-full.webp") : src);

export function ZoomImage({
  src, alt, caption, group = "page", priority = false, className = "", width, height, sizes,
}: { width: number; height: number; sizes: string; src: string; alt: string; caption?: string; group?: string; priority?: boolean; className?: string }) {
  const full = resized(fullSize(src), 2048, 90);
  return (
    <button
      type="button"
      className={`zoomable ${className}`}
      data-lb-group={group}
      data-lb-src={resized(src, 1200)}
      data-lb-full={full}
      data-lb-alt={alt}
      data-lb-caption={caption || alt}
      aria-label={`Preview image: ${caption || alt}`}
      onClick={(e) => window.dispatchEvent(new CustomEvent(OPEN, { detail: e.currentTarget }))}
    >
      <Img src={src} alt={alt} width={width} height={height} priority={priority} sizes={sizes} />
      <span className="zoom-pill" aria-hidden="true"><ZoomIcon /> Preview</span>
    </button>
  );
}

export function Lightbox() {
  const [items, setItems] = useState<Item[]>([]);
  const [index, setIndex] = useState(-1);
  const [scale, setScale] = useState(1);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [loaded, setLoaded] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const gesture = useRef<{ dist: number; scale: number; start: { x: number; y: number }; pos: { x: number; y: number }; moved: boolean } | null>(null);
  const lastTap = useRef(0);
  const open = index >= 0;
  const item = open ? items[index] : undefined;

  // Keep the picture inside the screen when zoomed.
  const clamp = useCallback((p: { x: number; y: number }, s: number) => {
    const st = stage.current?.getBoundingClientRect();
    const im = img.current;
    if (!st || !im) return p;
    const w = im.offsetWidth * s, h = im.offsetHeight * s;
    const mx = Math.max(0, (w - st.width) / 2), my = Math.max(0, (h - st.height) / 2);
    return { x: Math.min(mx, Math.max(-mx, p.x)), y: Math.min(my, Math.max(-my, p.y)) };
  }, []);

  // The refs are the source of truth during gestures; state drives the render.
  const scaleRef = useRef(1);
  const posRef = useRef({ x: 0, y: 0 });
  const apply = useCallback((s: number, p: { x: number; y: number }) => {
    scaleRef.current = s; posRef.current = p;
    setScale(s); setPos(p);
  }, []);

  const zoomTo = useCallback((next: number, at?: { x: number; y: number }) => {
    const prev = scaleRef.current, p = posRef.current;
    const s = Math.min(MAX, Math.max(MIN, next));
    if (s === 1) return apply(1, { x: 0, y: 0 });
    const st = stage.current?.getBoundingClientRect();
    if (!at || !st) return apply(s, clamp({ x: (p.x * s) / prev, y: (p.y * s) / prev }, s));
    // Zoom towards the pointer.
    const cx = at.x - (st.left + st.width / 2), cy = at.y - (st.top + st.height / 2);
    apply(s, clamp({ x: cx - ((cx - p.x) * s) / prev, y: cy - ((cy - p.y) * s) / prev }, s));
  }, [apply, clamp]);

  const reset = useCallback(() => apply(1, { x: 0, y: 0 }), [apply]);
  const go = useCallback((d: number) => {
    if (items.length < 2) return;
    setIndex((i) => (i + d + items.length) % items.length);
    setLoaded(false);
    reset();
  }, [items.length, reset]);
  const close = useCallback(() => { setIndex(-1); reset(); opener.current?.focus(); }, [reset]);

  // Open from any <ZoomImage>; the gallery is every picture in the same group, in page order.
  useEffect(() => {
    const onOpen = (e: Event) => {
      const el = (e as CustomEvent<HTMLElement>).detail;
      const group = el.dataset.lbGroup;
      const els = [...document.querySelectorAll<HTMLElement>(`[data-lb-group="${group}"]`)];
      setItems(els.map((x) => ({ src: x.dataset.lbSrc!, full: x.dataset.lbFull!, alt: x.dataset.lbAlt!, caption: x.dataset.lbCaption! })));
      setIndex(Math.max(0, els.indexOf(el)));
      setLoaded(false);
      opener.current = el;
      reset();
    };
    window.addEventListener(OPEN, onOpen);
    return () => window.removeEventListener(OPEN, onOpen);
  }, [reset]);

  // Lock page scroll, move focus into the dialog, keyboard shortcuts.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "+" || e.key === "=") zoomTo(scaleRef.current + 0.5);
      else if (e.key === "-") zoomTo(scaleRef.current - 0.5);
      else if (e.key === "0") reset();
    };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); };
  }, [open, close, go, zoomTo, reset]);

  // Wheel zoom (needs a non-passive listener to stop the page from scrolling).
  useEffect(() => {
    const el = stage.current;
    if (!el || !open) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      zoomTo(scaleRef.current * (e.deltaY < 0 ? 1.15 : 1 / 1.15), { x: e.clientX, y: e.clientY });
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [open, zoomTo]);

  const onDown = (e: React.PointerEvent) => {
    (e.target as Element).setPointerCapture?.(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const pts = [...pointers.current.values()];
    gesture.current = {
      dist: pts.length === 2 ? Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) : 0,
      scale: scaleRef.current, start: { x: e.clientX, y: e.clientY }, pos: posRef.current, moved: false,
    };
  };
  const onMove = (e: React.PointerEvent) => {
    if (!pointers.current.has(e.pointerId) || !gesture.current) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const g = gesture.current;
    const pts = [...pointers.current.values()];
    if (pts.length === 2 && g.dist) {
      // Pinch zoom around the midpoint.
      const d = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      g.moved = true;
      zoomTo(g.scale * (d / g.dist), { x: (pts[0].x + pts[1].x) / 2, y: (pts[0].y + pts[1].y) / 2 });
      return;
    }
    const dx = e.clientX - g.start.x, dy = e.clientY - g.start.y;
    if (Math.abs(dx) + Math.abs(dy) > 6) g.moved = true;
    if (scaleRef.current > 1) apply(scaleRef.current, clamp({ x: g.pos.x + dx, y: g.pos.y + dy }, scaleRef.current));
  };
  const onUp = (e: React.PointerEvent) => {
    const g = gesture.current;
    pointers.current.delete(e.pointerId);
    if (!g || pointers.current.size) return;
    const dx = e.clientX - g.start.x;
    // Swipe between pictures when not zoomed.
    if (scaleRef.current === 1 && g.moved && Math.abs(dx) > 60) go(dx < 0 ? 1 : -1);
    // Double tap / double click toggles zoom.
    if (!g.moved) {
      const now = Date.now();
      if (now - lastTap.current < 300) { if (scaleRef.current > 1) reset(); else zoomTo(2.5, { x: e.clientX, y: e.clientY }); lastTap.current = 0; }
      else lastTap.current = now;
    }
    gesture.current = null;
  };

  if (!open || !item) return null;
  return (
    // No download in the preview (client request): no "open full size" link, no right-click "Save image as", no dragging the picture out.
    <div className="lb" role="dialog" aria-modal="true" aria-label={`Image preview: ${item.caption}`} onContextMenu={(e) => e.preventDefault()}>
      <div className="lb-bar">
        <p className="lb-cap">
          {items.length > 1 && <span className="lb-count">{index + 1} / {items.length}</span>}
          <span>{item.caption}</span>
        </p>
        <div className="lb-tools">
          <button type="button" onClick={() => zoomTo(scale - 0.5)} disabled={scale <= MIN} aria-label="Zoom out"><Svg d="M5 12h14" /></button>
          <button type="button" className="lb-pct" onClick={reset} aria-label="Fit to screen" title="Fit to screen">{Math.round(scale * 100)}%</button>
          <button type="button" onClick={() => zoomTo(scale + 0.5)} disabled={scale >= MAX} aria-label="Zoom in"><Svg d="M12 5v14M5 12h14" /></button>
          <button type="button" ref={closeBtn} onClick={close} aria-label="Close preview"><Svg d="M6 6l12 12M18 6 6 18" /></button>
        </div>
      </div>

      <div
        ref={stage}
        className={`lb-stage${scale > 1 ? " zoomed" : ""}`}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onClick={(e) => { if (e.target === e.currentTarget && scale === 1) close(); }}
      >
        {!loaded && <span className="lb-spin" aria-hidden="true" />}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={img}
          key={item.full}
          src={item.full}
          alt={item.alt}
          draggable={false}
          onLoad={() => setLoaded(true)}
          style={{ transform: `translate3d(${pos.x}px, ${pos.y}px, 0) scale(${scale})`, opacity: loaded ? 1 : 0 }}
        />
      </div>

      {items.length > 1 && (
        <>
          <button type="button" className="lb-nav prev" onClick={() => go(-1)} aria-label="Previous image"><Svg d="M15 5l-7 7 7 7" /></button>
          <button type="button" className="lb-nav next" onClick={() => go(1)} aria-label="Next image"><Svg d="M9 5l7 7-7 7" /></button>
        </>
      )}
      <p className="lb-hint" aria-hidden="true">Scroll or pinch to zoom · drag to move · double-tap to zoom</p>
    </div>
  );
}

const Svg = ({ d }: { d: string }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);
const ZoomIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5M11 8v6M8 11h6" /></svg>
);
