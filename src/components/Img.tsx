import Image from "next/image";

/** Pictures the optimiser cannot fetch: other websites and old-site paths served through a rewrite. */
export const isRemote = (src: string) => /^https?:\/\//.test(src) || src.startsWith("/cms/") || src.startsWith("/assets/");

/** Address of a resized copy (WebP/AVIF) for places that need a plain URL: video posters and the zoom viewer. `w` must be a Next image width. */
export const resized = (src: string, w: 640 | 1200 | 2048, q: 75 | 90 = 75) =>
  isRemote(src) || src.startsWith("data:") ? src : `/_next/image?url=${encodeURIComponent(src)}&w=${w}&q=${q}`;

/**
 * Every picture on the website goes through this component: the visitor gets a WebP or AVIF copy sized for their
 * screen instead of the original upload (often 1 to 2 MB). `sizes` says how wide the picture is shown;
 * `width` and `height` give its shape, so the page does not jump while it loads.
 * `priority` is only for the picture at the top of a page; all others load as the visitor scrolls near them.
 */
export function Img({ src, alt, width, height, priority, sizes, className, style }: { src: string; alt: string; width: number; height: number; priority?: boolean; sizes?: string; className?: string; style?: React.CSSProperties }) {
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      priority={priority}
      sizes={sizes || "(max-width: 720px) 100vw, 600px"}
      className={className}
      style={style}
      unoptimized={isRemote(src)}
    />
  );
}
