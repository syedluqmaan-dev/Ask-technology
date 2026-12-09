"use client";

import { useEffect, useRef, useState } from "react";
import type { Testimonial } from "@/lib/types";
import { VideoDialog, youtubeId } from "./VideoDialog";
import { Phrases } from "./ui";

const INTERVAL = 3000;

/**
 * Customer quotes in a row of equal-size cards. Auto-advances one card every 3 seconds and loops,
 * pausing while the visitor hovers, touches, focuses or uses the arrows. No auto-play with reduced motion.
 * A quote has a Watch video button only when it is switched on in the CMS: it plays the quote's own YouTube video in a pop-up
 * when one is set, otherwise it opens the customer videos on YouTube (`videos`). The link beside the heading shows only when `link` is given. Renders nothing until real quotes exist in the CMS.
 */
export function Testimonials({ items, title = "Hear from our customers", link, videos }: { items: Testimonial[]; title?: string; link?: { label: string; url: string }; videos?: string }) {
  const track = useRef<HTMLUListElement>(null);
  const [paused, setPaused] = useState(false);
  const [video, setVideo] = useState<{ id: string; title: string } | null>(null);
  const resumeAt = useRef(0);

  const step = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".t-card");
    const gap = parseFloat(getComputedStyle(el).columnGap || "0") || 0;
    const by = card ? card.offsetWidth + gap : el.clientWidth;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    const atStart = el.scrollLeft <= 4;
    if (dir === 1 && atEnd) el.scrollTo({ left: 0, behavior: "smooth" });
    else if (dir === -1 && atStart) el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
    else el.scrollBy({ left: dir * by, behavior: "smooth" });
  };

  const manual = (dir: 1 | -1) => {
    resumeAt.current = Date.now() + INTERVAL * 2;
    step(dir);
  };

  useEffect(() => {
    if (items.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (paused || video || document.hidden || Date.now() < resumeAt.current) return;
      const el = track.current;
      if (!el || el.scrollWidth <= el.clientWidth + 4) return;
      step(1);
    }, INTERVAL);
    return () => window.clearInterval(id);
  }, [paused, video, items.length]);

  if (!items.length) return null;

  return (
    <section className="section" aria-labelledby="testimonials-h">
      <div className="wrap">
        <div className="head-row">
          <div>
            <p className="eyebrow">Testimonials</p>
            <h2 className="h2" id="testimonials-h"><Phrases text={title} /></h2>
          </div>
          <div className="t-nav">
            {link?.url && (
              <a className="btn btn-ghost t-yt" href={link.url} target="_blank" rel="noopener noreferrer">
                <Play /> {link.label || "Watch customer videos"}
              </a>
            )}
            {items.length > 2 && (
              <>
                <button type="button" className="btn btn-ghost" onClick={() => manual(-1)} aria-label="Previous testimonials">←</button>
                <button type="button" className="btn btn-ghost" onClick={() => manual(1)} aria-label="Next testimonials">→</button>
              </>
            )}
          </div>
        </div>
        <ul
          className="t-track"
          ref={track}
          aria-live="off"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          onTouchStart={() => { resumeAt.current = Date.now() + INTERVAL * 2; }}
        >
          {items.map((t) => (
            <li key={t.name + t.quote.slice(0, 20)} className="t-card">
              <div className="t-top">
                {t.photo
                  // eslint-disable-next-line @next/next/no-img-element
                  ? <span className="t-logo"><img src={t.photo} alt={t.company ? `${t.company} logo` : ""} loading="lazy" decoding="async" /></span>
                  : <span className="t-initial" aria-hidden="true">{(t.company || t.name)[0]}</span>}
                <span className="t-mark" aria-hidden="true">“</span>
              </div>
              <blockquote>{t.quote}</blockquote>
              {/* Video button only when switched on in the CMS: its own YouTube video when one is set, otherwise the customer videos on YouTube. */}
              {t.showVideo && (t.videoUrl || videos) && (() => {
                const href = (t.videoUrl || videos)!;
                const id = t.videoUrl ? youtubeId(t.videoUrl) : null;
                const label = t.videoUrl ? `Watch ${t.name}'s video` : "Watch customer videos on YouTube";
                return id
                  ? <button type="button" className="t-video" onClick={() => setVideo({ id, title: `${t.name}${t.company ? `, ${t.company}` : ""}` })} aria-label={label}><Play /> Watch video</button>
                  : <a className="t-video" href={href} target="_blank" rel="noopener noreferrer" aria-label={label}><Play /> Watch video</a>;
              })()}
              <div className="t-who">
                <b>{t.name}</b>
                <span>{[t.role, t.company].filter(Boolean).join(" · ")}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
      {video && <VideoDialog id={video.id} title={video.title} onClose={() => setVideo(null)} />}
    </section>
  );
}

const Play = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><rect x="1" y="4" width="22" height="16" rx="5" fill="#FF0000" /><path d="M10 8.5v7l6-3.5z" fill="#fff" /></svg>
);
