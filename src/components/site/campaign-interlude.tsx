import { useEffect, useRef } from "react";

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
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (!img) return;
    const preDecode = () => {
      if (typeof img.decode === "function") {
        img.decode().catch(() => {});
      }
    };
    if (img.complete && img.naturalWidth > 0) {
      preDecode();
    } else {
      img.addEventListener("load", preDecode, { once: true });
      return () => img.removeEventListener("load", preDecode);
    }
  }, [src, webpSrcSet]);

  return (
    <section
      id={id}
      aria-label={alt}
      className="w-full overflow-hidden bg-background"
    >
      <figure className="relative w-full overflow-hidden bg-background [backface-visibility:hidden] [transform:translateZ(0)]">
        <picture
          className="block w-full"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.16) 2.5%, rgba(0,0,0,0.48) 5.5%, rgba(0,0,0,0.82) 9.5%, rgba(0,0,0,0.97) 12.5%, rgba(0,0,0,1) 15%, rgba(0,0,0,1) 83%, rgba(0,0,0,0.96) 86%, rgba(0,0,0,0.8) 90%, rgba(0,0,0,0.5) 94%, rgba(0,0,0,0.2) 97.5%, rgba(0,0,0,0) 100%)",
            maskImage:
              "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.16) 2.5%, rgba(0,0,0,0.48) 5.5%, rgba(0,0,0,0.82) 9.5%, rgba(0,0,0,0.97) 12.5%, rgba(0,0,0,1) 15%, rgba(0,0,0,1) 83%, rgba(0,0,0,0.96) 86%, rgba(0,0,0,0.8) 90%, rgba(0,0,0,0.5) 94%, rgba(0,0,0,0.2) 97.5%, rgba(0,0,0,0) 100%)",
          }}
        >
          {webpSrcSet ? (
            <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
          ) : null}
          {avifSrcSet ? (
            <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} />
          ) : null}
          <img
            ref={imgRef}
            src={src}
            srcSet={srcSet}
            sizes={srcSet ? sizes : undefined}
            alt={alt}
            width={width}
            height={height}
            loading="eager"
            fetchPriority={priority ? "high" : "auto"}
            decoding="sync"
            className="block w-full h-auto [backface-visibility:hidden] [transform:translateZ(0)]"
          />
        </picture>

        {/* Subtle, tight edge feather keeping models and wall crisp */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-[1] w-[42%]"
          style={{
            background:
              "linear-gradient(to left, oklch(0.14 0.005 60 / 0.36) 0%, oklch(0.14 0.005 60 / 0.24) 22%, oklch(0.14 0.005 60 / 0.11) 50%, oklch(0.14 0.005 60 / 0.03) 78%, oklch(0.14 0.005 60 / 0) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-[1] w-[8%]"
          style={{
            background:
              "linear-gradient(to right, oklch(0.14 0.005 60 / 0.24) 0%, oklch(0.14 0.005 60 / 0.09) 45%, oklch(0.14 0.005 60 / 0) 100%)",
          }}
        />

          <figcaption className="pointer-events-none absolute inset-y-0 right-0 z-10 flex w-[38%] sm:w-[36%] md:w-[35%] flex-col justify-center items-end pr-2.5 sm:pr-7 md:pr-12 lg:pr-16 text-right -translate-y-0.5 sm:translate-y-0">
            <p className="label text-[6.5px] leading-none sm:text-[9px] md:text-[10.5px] tracking-[0.14em] sm:tracking-[0.18em] !text-foreground/85 drop-shadow-[0_1px_6px_rgba(0,0,0,0.5)]">
              {eyebrow}
            </p>
            <p className="text-display mt-0.5 sm:mt-1.5 text-[15px] leading-[0.95] sm:text-3xl md:text-4xl lg:text-5xl text-foreground drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)]">
              {headlineTop}
              <br />
              <span className="italic text-accent drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)]">
                {headlineAccent}
              </span>
            </p>
            <p className="mt-1 sm:mt-2 md:mt-2.5 max-w-[24ch] sm:max-w-[26ch] text-[7px] leading-[1.2] sm:text-[11px] md:text-xs lg:text-sm text-foreground/85 sm:leading-relaxed drop-shadow-[0_1px_8px_rgba(0,0,0,0.55)]">
              {note}
            </p>
          </figcaption>
        </figure>
    </section>
  );
}
