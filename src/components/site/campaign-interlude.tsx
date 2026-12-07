import { Reveal } from "@/components/site/motion-bits";

export interface CampaignInterludeProps {
  id: string;
  eyebrow: string;
  headlineTop: string;
  headlineAccent: string;
  note: string;
  src: string;
  alt: string;
}

/**
 * Pure editorial lookbook plate blended smoothly into the dark page surface,
 * with atmospheric typography placed over the open right-side sky instead of a click CTA.
 */
export function CampaignInterlude({
  id,
  eyebrow,
  headlineTop,
  headlineAccent,
  note,
  src,
  alt,
}: CampaignInterludeProps) {
  return (
    <section
      id={id}
      aria-label={alt}
      className="bg-background py-5 sm:py-8 border-b border-border/40"
    >
      <Reveal className="px-4 sm:px-6">
        <figure className="relative aspect-[1024/384] w-full overflow-hidden bg-background">
          <img
            src={src}
            alt={alt}
            width={1024}
            height={384}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-contain opacity-95"
          />

          {/* Soft edge blend into bg-background + subtle right-side sky scrim for text clarity */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background via-transparent to-background opacity-75" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background/70 via-transparent to-background/90" />

          <figcaption className="pointer-events-none absolute inset-y-0 right-0 z-10 flex w-[36%] sm:w-[38%] md:w-[36%] flex-col justify-center items-end pr-3.5 sm:pr-7 md:pr-12 text-right">
            <p className="hidden sm:block label text-[9px] md:text-[10.5px] tracking-[0.18em] text-white/75 drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)]">
              {eyebrow}
            </p>
            <p className="text-display mt-0 sm:mt-2 text-base sm:text-3xl md:text-4xl lg:text-5xl text-foreground leading-[0.95] drop-shadow-[0_2px_14px_rgba(0,0,0,0.9)]">
              {headlineTop}
              <br />
              <span className="italic text-accent">{headlineAccent}</span>
            </p>
            <p className="hidden md:block mt-3 max-w-[26ch] text-xs lg:text-sm text-white/75 leading-relaxed drop-shadow-[0_1px_8px_rgba(0,0,0,0.85)]">
              {note}
            </p>
          </figcaption>
        </figure>
      </Reveal>
    </section>
  );
}
