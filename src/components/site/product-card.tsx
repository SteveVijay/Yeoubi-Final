import { Link } from "@tanstack/react-router";
import type { Piece } from "@/data/pieces";

interface ProductCardProps {
  piece: Piece;
  priority?: boolean;
}

/**
 * Universal Product Card
 * Reusable across Tees, Scarves, and Accessories:
 * - Seamless bg-background charcoal surface with zero box border
 * - Compact aspect-square container eliminating vertical empty space
 * - Category-tuned framing & blend mode so garments float directly on the page canvas
 * - Dual-image crossfade on hover (front <-> alternate/worn/macro)
 */
export function ProductCard({ piece, priority = false }: ProductCardProps) {
  const isScarf = piece.category === "scarves";
  const isAccessory = piece.category === "accessories";
  const isDrop1 = piece.drop === "drop-01";
  const isDrop3 = piece.drop === "drop-03";
  const isComingSoon = piece.status === "coming-soon";
  const isSoldOut = piece.status === "sold-out";

  const hasDarkOpaqueBackdrop =
    isDrop1 ||
    piece.slug === "leopard-rosette-scarf" ||
    piece.slug === "raining-cats-and-dogs-scarf";

  const topCategoryLabel = isScarf
    ? "Poly-Woven Satin · 2 Sizes"
    : isAccessory
      ? `${piece.subCategory ? piece.subCategory.replace("-", " ").toUpperCase() : "ACCESSORY"} · 316L METAL`
      : `${piece.gsm || 240} GSM · ${piece.drop === "drop-02" ? "Oversize Fit" : "Boxy Fit"}`;

  // Category-specific framing to remove wasted top/bottom blank space
  const wrapperPadding = isAccessory || isDrop1 ? "p-0" : "p-2 sm:px-2 sm:pt-7 sm:pb-1.5";
  const imgFitClass = isAccessory
    ? "object-cover object-center"
    : isDrop1
      ? "object-cover object-center scale-[1.12]"
      : isScarf
        ? "object-contain scale-[1.12]"
        : "object-contain scale-[1.04]";
  const blendClass = hasDarkOpaqueBackdrop ? "mix-blend-lighten" : "";

  return (
    <Link
      to="/product/$slug"
      params={{ slug: piece.slug }}
      className="group block w-full text-left outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-md"
    >
      {/* Seamless Product Container matching exact website background with no border */}
      <div className="relative overflow-hidden rounded-md bg-background aspect-square transition-all duration-500">
        {/* Badge overlays */}
        <div className="absolute top-1.5 left-1.5 right-1.5 sm:top-2.5 sm:left-2.5 sm:right-2.5 z-10 flex justify-end sm:justify-between items-start gap-2 pointer-events-none">
          <span className="hidden sm:inline-block label font-mono text-[9px] px-2 py-0.5 rounded bg-background/85 text-foreground backdrop-blur-md border border-border/40 max-w-[75%] truncate">
            {topCategoryLabel}
          </span>
          <span
            className={`label font-mono text-[8px] sm:text-[9px] px-1.5 sm:px-2 py-0.5 rounded backdrop-blur-md shrink-0 ${
              isComingSoon
                ? "bg-amber-500/20 text-amber-300 border border-amber-500/40 font-semibold"
                : isSoldOut
                  ? "bg-red-500/20 text-red-300 border border-red-500/40"
                  : isDrop3
                    ? "bg-foreground text-background font-bold"
                    : piece.drop === "drop-02"
                      ? "bg-accent text-background font-bold"
                      : "bg-background/80 text-muted-foreground border border-border/40"
            }`}
          >
            {isComingSoon
              ? "Coming Soon"
              : isSoldOut
                ? "Sold Out"
                : isDrop3
                  ? "Drop 03"
                  : piece.drop === "drop-02"
                    ? "Drop 02"
                    : "Originals"}
          </span>
        </div>

        {/* Image Wrapper for tight framing and seamless charcoal integration */}
        <div className={`absolute inset-0 ${wrapperPadding} flex items-center justify-center`}>
          <div className="relative w-full h-full transition-transform duration-700 ease-out group-hover:scale-105 group-focus-visible:scale-105">
            {/* Front / Macro image */}
            <img
              src={piece.img}
              alt={piece.name}
              className={`absolute inset-0 h-full w-full ${imgFitClass} ${blendClass} transition-opacity duration-700 ease-out ${
                piece.imageClass || ""
              } ${piece.imgBack ? "group-hover:opacity-0 group-focus-visible:opacity-0" : ""}`}
              width={800}
              height={800}
              loading={priority ? "eager" : "lazy"}
            />
            {/* Back / Detail / Worn image (cross-fade on hover) */}
            {piece.imgBack && (
              <img
                src={piece.imgBack}
                alt={`${piece.name} — alternate view`}
                className={`absolute inset-0 h-full w-full ${imgFitClass} ${blendClass} opacity-0 transition-opacity duration-700 ease-out group-hover:opacity-100 group-focus-visible:opacity-100 ${
                  piece.imageClassBack || piece.imageClass || ""
                }`}
                loading="lazy"
                width={800}
                height={800}
              />
            )}
          </div>
        </div>

        {/* Hover CTA overlay button */}
        <div className="absolute bottom-2.5 inset-x-2.5 z-10 opacity-0 transform translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0">
          <div className="w-full text-center py-2 bg-white text-black rounded text-[11px] font-mono uppercase tracking-wider font-bold shadow-md">
            {isComingSoon ? "View Specs →" : "View Piece →"}
          </div>
        </div>
      </div>

      {/* Product Meta */}
      <div className="mt-2.5 sm:mt-3.5 space-y-0.5 sm:space-y-1">
        <div className="flex items-center justify-between gap-2">
          <p className="label font-mono text-[10px] sm:text-xs text-muted-foreground">{piece.code}</p>
          <span className="hidden sm:inline label font-mono text-[10px] text-accent">
            {piece.drop === "drop-03"
              ? "Hardware"
              : piece.drop === "drop-02"
                ? "Heated Drop"
                : "Chapter 01"}
          </span>
        </div>
        <h3 className="text-display text-base sm:text-xl md:text-2xl italic text-foreground leading-snug group-hover:text-accent transition-colors line-clamp-2">
          {piece.name}
        </h3>
        <div className="flex items-baseline flex-wrap gap-x-2 gap-y-0.5 pt-0.5">
          <span className="font-mono text-sm sm:text-base font-medium text-foreground whitespace-nowrap">
            {piece.price}
          </span>
          {piece.originalPrice && (
            <span className="font-mono text-[11px] sm:text-sm text-muted-foreground line-through whitespace-nowrap">
              {piece.originalPrice}
            </span>
          )}
          {isComingSoon && (
            <span className="hidden sm:inline label font-mono text-[9px] text-amber-400 ml-auto">
              Drop 03
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
