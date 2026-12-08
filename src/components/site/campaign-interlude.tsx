import { useCallback, useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/site/motion-bits";

export interface CampaignInterludeProps {
  id: string;
  eyebrow: string;
  headlineTop: string;
  headlineAccent: string;
  note: string;
  src: string;
  avifSrcSet?: string;
  webpSrcSet?: string;
  srcSet?: string;
  sizes?: string;
  width?: number;
  height?: number;
  priority?: boolean;
  alt: string;
}

/**
 * Edge-to-edge editorial lookbook banner rendered strictly in the image's natural ratio
 * (w-full h-auto) with multi-width AVIF/WebP/JPEG responsive sources, lazy fade-in,
 * GPU-pinned layer compositing, and theme typography over the right concrete negative space.
 */
export function CampaignInterlude({
  id,
  eyebrow,
  headlineTop,
  headlineAccent,
  note,
  src,
  avifSrcSet,
  webpSrcSet,
  srcSet,
  sizes = "100vw",
  width = 3840,
  height = 1440,
  priority = false,
  alt,
}: CampaignInterludeProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loaded, setLoaded] = useState(priority);

  const markLoaded = useCallback(() => {
    setLoaded(true);
  }, []);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [src, avifSrcSet, webpSrcSet, srcSet]);

  return (
    <section
      id={id}
      aria-label={alt}
      className="w-full overflow-hidden bg-background"
    >
      <Reveal className="w-full">
        <figure className="relative w-full overflow-hidden [backface-visibility:hidden] [transform:translateZ(0)]">
          <picture className="block w-full">
            {avifSrcSet ? (
              <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} />
            ) : null}
            {webpSrcSet ? (
              <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
            ) : null}
            <img
              ref={imgRef}
              src={src}
              srcSet={srcSet}
              sizes={srcSet ? sizes : undefined}
              alt={alt}
              width={width}
              height={height}
              loading={priority ? "eager" : "lazy"}
              fetchPriority={priority ? "high" : "auto"}
              decoding="async"
              onLoad={markLoaded}
              onError={markLoaded}
              className={`block w-full h-auto transition-opacity duration-500 ease-out [backface-visibility:hidden] [transform:translateZ(0)] ${
                loaded ? "opacity-100" : "opacity-0"
              }`}
            />
          </picture>

          {/* Subtle top & bottom seam blend into site obsidian background (leaves subjects untouched & sharp) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-[14%] bg-gradient-to-b from-background/90 via-background/30 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[18%] bg-gradient-to-t from-background/95 via-background/35 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-[1] w-[48%] bg-gradient-to-l from-background/45 via-background/12 to-transparent"
          />

          <figcaption className="pointer-events-none absolute inset-y-0 right-0 z-10 flex w-[36%] sm:w-[36%] md:w-[35%] flex-col justify-center items-end pr-3 sm:pr-7 md:pr-12 lg:pr-16 text-right">
            <p className="hidden sm:block label text-[9px] md:text-[10.5px] tracking-[0.18em] !text-foreground/85 drop-shadow-[0_1px_6px_rgba(0,0,0,0.5)]">
              {eyebrow}
            </p>
            <p className="text-display mt-0 sm:mt-1.5 text-sm leading-[0.95] sm:text-3xl md:text-4xl lg:text-5xl text-foreground drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)]">
              {headlineTop}
              <br />
              <span className="italic text-accent drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)]">
                {headlineAccent}
              </span>
            </p>
            <p className="hidden md:block mt-2.5 max-w-[26ch] text-xs lg:text-sm text-foreground/85 leading-relaxed drop-shadow-[0_1px_8px_rgba(0,0,0,0.55)]">
              {note}
            </p>
          </figcaption>
        </figure>
      </Reveal>
    </section>
  );
}
