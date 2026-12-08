import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState, useEffect } from "react";
import type { Piece } from "@/data/pieces";
import { ProductCard } from "./product-card";

interface HorizontalCollectionProps {
  id?: string;
  tag: string;
  title: string;
  description?: string;
  viewAllLink: {
    to: string;
    text: string;
    params?: Record<string, string>;
    search?: Record<string, unknown>;
    hash?: string;
  };
  pieces: Piece[];
  hideBottomBorder?: boolean;
}

export function HorizontalCollection({
  id,
  tag,
  title,
  description,
  viewAllLink,
  pieces,
  hideBottomBorder = false,
}: HorizontalCollectionProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
  };

  useEffect(() => {
    checkScroll();
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll);
    return () => {
      el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, [pieces]);

  const scroll = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    // Advance by container width (showing the next 4 items)
    const scrollAmount = el.clientWidth;
    el.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section
      id={id}
      className={`py-7 sm:py-9 md:py-12 ${hideBottomBorder ? "" : "border-b border-border/60"}`}
    >
      {/* Header Row */}
      <div className="px-4 sm:px-6 mb-4 md:mb-7 flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4">
        <div>
          <p className="label font-mono uppercase tracking-widest text-accent mb-2">{tag}</p>
          {/* Exactly in the 'The Pieces.' font and styling: text-display italic font-normal */}
          <h2 className="text-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl italic font-normal text-foreground leading-[1.05]">
            {title}
          </h2>
          {description && (
            <p className="mt-3 text-xs sm:text-sm text-muted-foreground font-mono max-w-xl">
              {description}
            </p>
          )}
        </div>

        <div className="flex items-center justify-between md:justify-end gap-4 w-full md:w-auto">
          {/* View All link */}
          <Link
            to={viewAllLink.to}
            params={viewAllLink.params}
            search={viewAllLink.search}
            hash={viewAllLink.hash}
            className="label text-xs font-mono uppercase tracking-wider text-muted-foreground hover:text-foreground border-b border-border hover:border-foreground pb-0.5 transition-colors"
          >
            {viewAllLink.text} &gt;
          </Link>

          {/* Left / Right Carousel Controls on tablet/desktop */}
          <div className="hidden sm:flex items-center gap-2">
            <button
              type="button"
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              aria-label="Scroll left"
              className={`p-2.5 rounded-full border border-border transition-all ${
                canScrollLeft
                  ? "bg-surface hover:bg-background text-foreground hover:border-foreground shadow-sm"
                  : "opacity-25 cursor-not-allowed text-muted-foreground"
              }`}
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              aria-label="Scroll right"
              className={`p-2.5 rounded-full border border-border transition-all ${
                canScrollRight
                  ? "bg-surface hover:bg-background text-foreground hover:border-foreground shadow-sm"
                  : "opacity-25 cursor-not-allowed text-muted-foreground"
              }`}
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Moving Scroll Track */}
      <div className="relative px-4 sm:px-6">
        {/* Mobile floating swipe arrows hovering directly over the product photo edge */}
        {canScrollLeft && (
          <button
            type="button"
            onClick={() => scroll("left")}
            aria-label={`Scroll ${title} left`}
            className="sm:hidden absolute left-2 top-[22vw] -translate-y-1/2 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-background/85 text-foreground backdrop-blur-md shadow-lg active:scale-95 transition"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
        )}
        {canScrollRight && (
          <button
            type="button"
            onClick={() => scroll("right")}
            aria-label={`Scroll ${title} right`}
            className="sm:hidden absolute right-2 top-[22vw] -translate-y-1/2 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-background/85 text-foreground backdrop-blur-md shadow-lg active:scale-95 transition"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        )}
        <div
          ref={scrollRef}
          className="flex gap-3.5 sm:gap-6 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory pb-1 pt-1"
        >
          {pieces.map((piece, i) => (
            <div
              key={piece.slug}
              className="w-[44vw] sm:w-[calc((100%-1.5rem)/2)] md:w-[calc((100%-2*1.5rem)/3)] lg:w-[calc((100%-3*1.5rem)/4)] shrink-0 snap-start"
            >
              <ProductCard piece={piece} priority={i < 4} />
            </div>
          ))}

          {/* View All End Card matching exact card width and aspect ratio */}
          <div className="w-[44vw] sm:w-[calc((100%-1.5rem)/2)] md:w-[calc((100%-2*1.5rem)/3)] lg:w-[calc((100%-3*1.5rem)/4)] shrink-0 snap-start flex items-start">
            <Link
              to={viewAllLink.to}
              params={viewAllLink.params}
              search={viewAllLink.search}
              hash={viewAllLink.hash}
              className="w-full aspect-square rounded-md border border-dashed border-border/80 hover:border-accent bg-surface/30 hover:bg-surface/60 transition-all flex flex-col items-center justify-center p-3 sm:p-6 text-center group"
            >
              <span className="label font-mono text-[9px] sm:text-[10px] text-accent mb-1 sm:mb-2 uppercase">Complete Drop</span>
              <span className="text-display text-lg sm:text-3xl italic text-foreground group-hover:text-accent transition-colors">
                {viewAllLink.text}
              </span>
              <span className="mt-2.5 sm:mt-4 h-7 w-7 sm:h-9 sm:w-9 rounded-full border border-border group-hover:border-accent flex items-center justify-center text-muted-foreground group-hover:text-accent transition-all">
                <ChevronRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
