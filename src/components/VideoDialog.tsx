"use client";

import { useEffect, useRef } from "react";

/** The video ID from any common YouTube link (watch, youtu.be, shorts, embed, live). Null if it is not a YouTube video link. */
export function youtubeId(url: string): string | null {
  try {
    const u = new URL(url.trim());
    const host = u.hostname.replace(/^(www\.|m\.)/, "");
    let id: string | null = null;
    if (host === "youtu.be") id = u.pathname.slice(1).split("/")[0];
    else if (host === "youtube.com" || host === "youtube-nocookie.com") {
      id = u.searchParams.get("v") || u.pathname.match(/^\/(?:shorts|embed|live)\/([^/?#]+)/)?.[1] || null;
    }
    return id && /^[\w-]{6,20}$/.test(id) ? id : null;
  } catch {
    return null;
  }
}

/** Plays a YouTube video in a pop-up over the page. Closes with Esc, the close button or a click outside the video. */
export function VideoDialog({ id, title, onClose }: { id: string; title: string; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
  }, []);
  return (
    <dialog
      ref={ref}
      className="modal video-modal"
      aria-label={title}
      onClose={onClose}
      onClick={(e) => { if (e.target === e.currentTarget) ref.current?.close(); }}
    >
      <div className="modal-box">
        <button type="button" className="modal-x" onClick={() => ref.current?.close()} aria-label="Close video">×</button>
        <div className="video-frame">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        </div>
      </div>
    </dialog>
  );
}
