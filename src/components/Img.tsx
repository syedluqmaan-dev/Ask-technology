import Image from "next/image";

const isRemote = (src: string) => /^https?:\/\//.test(src) || src.startsWith("/cms/") || src.startsWith("/assets/");

/** Image that works for local files, CMS media and old-site images. */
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
      unoptimized={isRemote(src) && !src.startsWith("/api/")}
    />
  );
}
