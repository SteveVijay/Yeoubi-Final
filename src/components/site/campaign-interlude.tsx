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
 * Full-bleed editorial lookbook plate:
 * - Mobile (< 640px): crops neatly onto the three models in 16:9 so subjects read clearly,
 *   with typography placed in a clean strip below so no face or tee is covered.
 * - Tablet/Desktop (sm+): spans 100% edge-to-edge at native 8:3 with dark editorial ink
 *   sitting cleanly over the sunlit right concrete wall (no muddy black overlay).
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
      className="w-full overflow-hidden bg-background border-y border-border/50"
    >
      <Reveal className="w-full">
        <figure className="w-full bg-background">
          <div className="relative aspect-[16/9] sm:aspect-[1024/384] w-full overflow-hidden bg-background">
            <img
              src={src}
              alt={alt}
              width={1024}
              height={384}
              loading="eager"
              decoding="async"
              className="h-full w-full object-cover object-[4%_center] sm:object-center"
            />

            {/* Desktop/tablet editorial copy directly over the sunlit right concrete wall */}
            <figcaption className="pointer-events-none hidden sm:flex absolute inset-y-0 right-0 z-10 w-[36%] md:w-[35%] flex-col justify-center items-end pr-6 md:pr-12 lg:pr-16 text-right">
              <p className="label text-[9px] md:text-[10.5px] tracking-[0.18em] !text-foreground/85 drop-shadow-[0_1px_6px_rgba(0,0,0,0.5)]">
                {eyebrow}
              </p>
              <p className="text-display mt-1.5 text-2xl md:text-4xl lg:text-5xl text-foreground leading-[0.95] drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)]">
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
          </div>

          {/* Mobile editorial caption below the image so faces and tees stay completely clear */}
          <div className="sm:hidden px-4 py-4 bg-background flex flex-col items-start text-left border-t border-border/40">
            <p className="label text-[9.5px] tracking-[0.16em] text-accent">
              {eyebrow}
            </p>
            <p className="text-display mt-1 text-2xl text-foreground leading-[1.02]">
              {headlineTop}{" "}
              <span className="italic text-accent">{headlineAccent}</span>
            </p>
            <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">
              {note}
            </p>
          </div>
        </figure>
      </Reveal>
    </section>
  );
}
