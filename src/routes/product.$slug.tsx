import { createFileRoute, Link, notFound, useNavigate, useRouter } from "@tanstack/react-router";
import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState, useMemo, useRef } from "react";
import { ArrowLeft, Heart, Instagram, Ruler, ShieldCheck, Sparkles, ZoomIn } from "lucide-react";
import { toast } from "sonner";

import { getProductSeo, SITE_SEO_CONFIG, toAbsoluteUrl } from "@/config/seo-content";
import { parsePriceNum } from "@/lib/catalog";
import { PageShell } from "@/components/site/page-shell";
import { ProductCard } from "@/components/site/product-card";
import {
  NecklaceLengthTable,
  RingSizeChartTable,
  ScarfSizeChartTable,
  SizeChartTable,
  WaistChainSizeChartTable,
} from "@/components/site/size-chart-table";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { getPieceBySlug, pieces, type Piece } from "@/data/pieces";
import { DROP2_TEE_SIZE_CHART, TEE_SIZE_CHART } from "@/data/size-chart";
import { useCart } from "@/lib/cart-context";
import { useWishlist } from "@/lib/wishlist-context";
import { DELIVERY_FEE_INR, INSTAGRAM_HANDLE } from "@/config/site";

export const Route = createFileRoute("/product/$slug")({
  loader: ({ params }) => {
    const piece = getPieceBySlug(params.slug);
    if (!piece) throw notFound();
    return piece;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [] };
    const seo = getProductSeo(loaderData);
    const absImg = toAbsoluteUrl(loaderData.img);
    const canonicalUrl = `${SITE_SEO_CONFIG.siteUrl}/product/${loaderData.slug}`;
    return {
      meta: [
        { title: seo.title },
        { name: "description", content: seo.description },
        { name: "keywords", content: seo.keywords?.join(", ") },
        { property: "og:title", content: seo.title },
        { property: "og:description", content: seo.description },
        { property: "og:image", content: absImg },
        { property: "og:url", content: canonicalUrl },
        { property: "og:type", content: "product" },
        { name: "twitter:title", content: seo.title },
        { name: "twitter:description", content: seo.description },
        { name: "twitter:image", content: absImg },
      ],
      links: [
        { rel: "canonical", href: canonicalUrl },
      ],
    };
  },
  component: ProductPage,
});

function ProductPage() {
  const piece = Route.useLoaderData();
  const router = useRouter();
  const navigate = useNavigate();
  const { addToBag } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const [selectedVariant, setSelectedVariant] = useState<string>(
    piece.availableSizes[0] || "One Size"
  );
  const [justAdded, setJustAdded] = useState(false);
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [macroZoom, setMacroZoom] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    setSelectedVariant(piece.availableSizes[0] || "One Size");
    setActiveImgIdx(0);
    setMacroZoom(false);
  }, [piece.slug, piece.availableSizes]);

  const isScarf = piece.category === "scarves";
  const isAccessory = piece.category === "accessories";

  function handleBack() {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.history.back();
    } else {
      navigate({ to: isAccessory ? "/accessories" : isScarf ? "/scarves" : "/tees" });
    }
  }
  const isDrop2Tee = piece.drop === "drop-02" && !isScarf && !isAccessory;
  const isEarCuff = piece.subCategory === "ear-cuffs";
  const isGlasses = piece.subCategory === "cooling-glasses";
  const isRing = piece.subCategory === "rings";
  const isWaist = piece.subCategory === "waist-chains" || piece.subCategory === "waist-charms";
  const isNeck = piece.subCategory === "necklaces" || piece.subCategory === "chains";
  const isComingSoon = piece.status === "coming-soon";
  const isSaved = isInWishlist(piece.slug);

  // Dynamic price calculation
  const displayPrice = useMemo(() => {
    if (isScarf) {
      return selectedVariant === "80×80 cm" ? "Rs. 299.00" : "Rs. 249.00";
    }
    if (piece.variantSpec) {
      const opt = piece.variantSpec.options.find((o) => o.id === selectedVariant);
      if (opt?.priceDelta) {
        const baseNum = parsePriceNum(piece.price);
        const total = baseNum + opt.priceDelta;
        return `Rs. ${total.toLocaleString("en-IN")}.00`;
      }
    }
    return piece.price;
  }, [piece, selectedVariant, isScarf]);

  const stockCount = piece.stock[selectedVariant] ?? 10;
  const inStock = stockCount > 0;

  function handleAdd() {
    addToBag(piece, selectedVariant, displayPrice);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  }

  // Instagram DM order message
  const dmUrl = useMemo(() => {
    const text = encodeURIComponent(
      `Hi Yeoubi! I want to order:\n${piece.code} — ${piece.name}\nVariant: ${selectedVariant}\nPrice: ${displayPrice} (+ ₹${DELIVERY_FEE_INR} delivery)\nPlease share payment UPI details!`
    );
    return `https://ig.me/m/${INSTAGRAM_HANDLE}?text=${text}`;
  }, [piece, selectedVariant, displayPrice]);

  // Wear it with recommendation pieces
  const wearItWithPieces = useMemo(() => {
    if (!piece.wearItWith || piece.wearItWith.length === 0) return [];
    return piece.wearItWith
      .map((slug) => getPieceBySlug(slug))
      .filter((p): p is Piece => Boolean(p));
  }, [piece]);

  // Keep exploring recommendations
  const keepExploringPieces = useMemo(() => {
    return pieces.filter((p) => p.slug !== piece.slug).slice(0, 4);
  }, [piece.slug]);

  const primaryLabel = piece.primaryImageLabel || (isAccessory ? "Macro" : isScarf ? "Full" : "Front");
  const altLabel = piece.altImageLabel || (isAccessory ? "On-body" : isScarf ? "Detail" : "Back");
  const galleryImages = useMemo(() => {
    if (piece.images && piece.images.length > 0) return piece.images;
    if (piece.imgBack) return [piece.img, piece.imgBack];
    return [piece.img];
  }, [piece]);
  const galleryLabels = useMemo(() => {
    if (piece.imageLabels && piece.imageLabels.length === galleryImages.length) {
      return piece.imageLabels;
    }
    return galleryImages.map((_, i) => (i === 0 ? primaryLabel : i === 1 ? altLabel : `Detail ${i}`));
  }, [piece.imageLabels, galleryImages, primaryLabel, altLabel]);
  const currentImgSrc = galleryImages[activeImgIdx] || piece.img;
  const currentImgLabel = galleryLabels[activeImgIdx] || primaryLabel;

  const productJsonLd = useMemo(() => getProductSeo(piece).jsonLd, [piece]);

  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      {/* Prominent Top Back Bar (Returns to exact previous page) */}
      <div className="px-4 sm:px-6 pt-20 sm:pt-24 md:pt-32 max-w-7xl mx-auto flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={handleBack}
          className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-surface/60 px-4 py-2 text-xs font-mono uppercase tracking-wider text-foreground hover:border-accent hover:text-accent transition-all"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back</span>
        </button>

        <Link
          to={isAccessory ? "/accessories" : isScarf ? "/scarves" : "/tees"}
          className="label hover:text-accent transition-colors"
        >
          All {isAccessory ? "Accessories" : isScarf ? "Scarves" : "Tees"} →
        </Link>
      </div>

      <section className="grid grid-cols-1 gap-6 sm:gap-10 px-4 sm:px-6 pb-16 pt-4 md:grid-cols-2 md:gap-16 md:pb-28 md:pt-8 max-w-7xl mx-auto">
        {/* Left Column: Gallery (Compact proportion on mobile + horizontal touch swipe) */}
        <div>
          <div
            className="group relative overflow-hidden rounded-lg bg-background aspect-square max-w-[270px] sm:max-w-[350px] md:max-w-none mx-auto cursor-zoom-in touch-pan-y"
            onClick={() => setMacroZoom((z) => !z)}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (galleryImages.length < 2 || touchStartX.current === null) return;
              const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
              const diff = endX - touchStartX.current;
              touchStartX.current = null;
              if (Math.abs(diff) > 36) {
                setActiveImgIdx((prev) =>
                  diff < 0
                    ? (prev + 1) % galleryImages.length
                    : (prev - 1 + galleryImages.length) % galleryImages.length
                );
              }
            }}
          >
            <img
              src={currentImgSrc}
              alt={`${piece.name} — ${currentImgLabel}`}
              className={`absolute inset-0 h-full w-full ${
                isAccessory
                  ? `object-cover p-0 ${activeImgIdx === 0 ? piece.imageClass || "" : piece.imageClassBack || piece.imageClass || ""}`
                  : piece.drop === "drop-01"
                    ? `object-contain p-4 mix-blend-lighten ${activeImgIdx === 0 ? piece.imageClass || "" : piece.imageClassBack || piece.imageClass || ""}`
                    : `object-contain p-4 ${activeImgIdx === 0 ? piece.imageClass || "" : piece.imageClassBack || piece.imageClass || ""}`
              } transition-transform duration-700 ease-out ${
                macroZoom ? "scale-150 cursor-zoom-out" : "group-hover:scale-105"
              }`}
            />

            {/* Macro Zoom Hint Pill */}
            <div className="absolute top-4 right-4 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-background/80 text-foreground font-mono text-[10px] backdrop-blur-md border border-border/60 pointer-events-none">
              <ZoomIn className="h-3 w-3 text-accent" />
              <span>{macroZoom ? "Tap to fit" : "Tap to zoom"}</span>
            </div>

            {/* On-Body / Material watermark tag */}
            <div className="absolute bottom-4 left-4 z-10 pointer-events-none">
              <span className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground/80 px-2 py-0.5 rounded bg-black/60 border border-white/10">
                {currentImgLabel} View
              </span>
            </div>
          </div>

          {/* Multi-Image Toggle Buttons */}
          {galleryImages.length > 1 && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-2">
                {galleryImages.map((_, idx) => (
                  <button
                    key={galleryLabels[idx]}
                    type="button"
                    onClick={() => setActiveImgIdx(idx)}
                    className={`label text-xs px-4 py-1.5 rounded transition ${
                      activeImgIdx === idx
                        ? "bg-foreground text-background font-bold border border-foreground"
                        : "bg-surface text-muted-foreground border border-border hover:text-foreground"
                    }`}
                  >
                    {galleryLabels[idx]}
                  </button>
                ))}
              </div>

              <span className="font-mono text-xs text-muted-foreground">
                {galleryImages.length} Views · 1:1 Scale
              </span>
            </div>
          )}
        </div>

        {/* Right Column: Info & Action Controls */}
        <div>
          <div className="flex items-center justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <span className="label font-mono !text-[11px] text-muted-foreground">{piece.code}</span>
              <span className="h-1 w-1 rounded-full bg-accent" />
              <span className="label font-mono text-[10px] text-accent">{piece.dropLabel}</span>
              <span className="label font-mono text-[9px] px-2 py-0.5 rounded bg-surface border border-border text-muted-foreground uppercase">
                {isAccessory
                  ? `${piece.subCategory?.replace("-", " ")}`
                  : isScarf
                    ? "Satin Scarf"
                    : "Streetwear Tee"}
              </span>
            </div>

            {/* Wishlist toggle */}
            <button
              type="button"
              onClick={() => toggleWishlist(piece.slug)}
              className="flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-foreground transition p-1"
              aria-label="Save to Wishlist"
            >
              <Heart
                className={`h-4 w-4 ${isSaved ? "fill-accent text-accent" : ""}`}
              />
              <span>{isSaved ? "Saved" : "Save"}</span>
            </button>
          </div>

          <h1 className="text-display mt-2 text-4xl italic md:text-6xl">{piece.name}</h1>

          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
            <p className="font-mono text-2xl font-medium text-foreground whitespace-nowrap">
              {displayPrice}
            </p>
            {piece.originalPrice && (
              <p className="font-mono text-sm text-muted-foreground line-through whitespace-nowrap">
                {piece.originalPrice}
              </p>
            )}
            <span className="label font-mono text-[9px] px-2 py-0.5 rounded bg-accent/15 text-accent border border-accent/30 whitespace-nowrap">
              Tax Included · ₹{DELIVERY_FEE_INR} Delivery
            </span>
          </div>

          <p className="mt-5 leading-relaxed text-muted-foreground text-sm md:text-base">
            {piece.description}
          </p>

          {/* Colorway Selector (when piece has alternate color editions) */}
          {piece.colorways && piece.colorways.length > 1 && (
            <div className="mt-6 rounded-lg border border-border/80 bg-surface/30 px-5 py-4 backdrop-blur-sm">
              <p className="label text-foreground mb-2.5">Colorway</p>
              <div className="flex flex-wrap gap-2.5">
                {piece.colorways.map((cw) => {
                  const isCurrent = cw.slug === piece.slug;
                  return (
                    <Link
                      key={cw.slug}
                      to="/product/$slug"
                      params={{ slug: cw.slug }}
                      className={`inline-flex items-center gap-2 rounded-md border px-3.5 py-2 text-xs font-mono uppercase tracking-wider transition ${
                        isCurrent
                          ? "border-foreground bg-foreground text-background font-bold"
                          : "border-border bg-surface text-foreground hover:border-accent"
                      }`}
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-white/25 shrink-0"
                        style={{ backgroundColor: cw.swatch }}
                        aria-hidden="true"
                      />
                      <span>{cw.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          {/* Variant Selector Box */}
          <div className={`${piece.colorways && piece.colorways.length > 1 ? "mt-4" : "mt-8"} rounded-lg border border-border/80 bg-surface/30 p-5 backdrop-blur-sm`}>
            <div className="mb-3 flex items-center justify-between">
              <p className="label text-foreground">
                Select{" "}
                {piece.variantSpec?.label ||
                  (isRing
                    ? "Ring Size"
                    : isWaist
                      ? "Waist Length"
                      : isNeck
                        ? "Chain Length"
                        : isScarf
                          ? "Dimensions"
                          : "Size")}
              </p>

              {/* Sizing Guide Modal Trigger (omitted for fixed one-size accessories) */}
              {!isEarCuff && !isGlasses && !isNeck && (
                <Dialog>
                  <DialogTrigger asChild>
                    <button
                      type="button"
                      className="label text-accent hover:underline flex items-center gap-1"
                    >
                      <Ruler className="h-3 w-3" />
                      <span>Fit Guide</span>
                    </button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-xl max-h-[85vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle className="text-display text-2xl font-normal">
                        {isRing
                          ? "Free Size Ring Fit & Adjustment Guide"
                          : isWaist
                            ? "Waist & Hip Chain Fit Guide"
                            : isNeck
                              ? "Necklace Length Placement Guide"
                              : isScarf
                                ? "Scarf Dimensions & Guide"
                                : isDrop2Tee
                                  ? "Drop 02 Unisex Oversized T-Shirt Size Chart"
                                  : "Tee Size Chart"}
                      </DialogTitle>
                      <DialogDescription>
                        {isRing
                          ? "All current Yeoubi Drop 03 rings ship in an open adjustable Free Size cuff (fits roughly India 7–16 / ~15–18 mm inside diameter). Gently flex the open band to match your finger."
                          : isWaist
                            ? "Each Yeoubi waist chain drops in a single fixed size tailored to that design. Individual piece dimensions are listed on the spec sheet."
                            : isNeck
                              ? "All Yeoubi Drop 03 neckpieces ship in one fixed standard length with no alternate length options."
                              : isScarf
                                ? "Square satin scarves in 55×55 cm (bandana) and 80×80 cm (full head-wrap / shawl)."
                                : "All measurements taken flat in inches across garment."}
                      </DialogDescription>
                    </DialogHeader>

                    <div className="mt-4">
                      {isRing ? (
                        <RingSizeChartTable />
                      ) : isWaist ? (
                        <WaistChainSizeChartTable />
                      ) : isNeck ? (
                        <NecklaceLengthTable />
                      ) : isScarf ? (
                        <ScarfSizeChartTable />
                      ) : isDrop2Tee ? (
                        <SizeChartTable rows={DROP2_TEE_SIZE_CHART} unit="inches" />
                      ) : (
                        <SizeChartTable rows={TEE_SIZE_CHART} unit="inches" />
                      )}
                    </div>
                  </DialogContent>
                </Dialog>
              )}
            </div>

            {/* Variant Option Pills */}
            <div className="flex flex-wrap gap-2.5">
              {piece.availableSizes.map((s) => {
                const isSelected = selectedVariant === s;
                return (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSelectedVariant(s)}
                    className={`h-11 px-4 rounded border text-sm font-mono transition-all ${
                      isSelected
                        ? "border-accent bg-accent text-background font-bold shadow-md"
                        : "border-border hover:border-foreground bg-background text-foreground"
                    }`}
                  >
                    {s}
                  </button>
                );
              })}
            </div>

            {/* Low-stock indicator */}
            {inStock && stockCount < 10 && (
              <p className="mt-3 text-xs font-mono text-amber-400">
                Low batch: only {stockCount} pieces remaining in {selectedVariant}.
              </p>
            )}
          </div>

          {/* Action Buttons: Add to Bag + Instagram DM */}
          <div className="mt-6 space-y-3">
            <Button
              onClick={handleAdd}
              disabled={!inStock}
              className="w-full h-12 text-sm font-mono uppercase tracking-wider font-semibold"
            >
              <AnimatePresence mode="wait" initial={false}>
                {justAdded ? (
                  <motion.span
                    key="added"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    className="inline-flex items-center gap-2"
                  >
                    ✓ Added to Bag
                  </motion.span>
                ) : (
                  <motion.span
                    key="add"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                  >
                    Add to Bag — {displayPrice}
                  </motion.span>
                )}
              </AnimatePresence>
            </Button>

            {/* Secondary Instagram DM Order Button */}
            <a
              href={dmUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 w-full h-11 rounded-md border border-border/80 bg-surface/60 hover:bg-surface text-foreground font-mono text-xs uppercase tracking-wider transition"
            >
              <Instagram className="h-4 w-4 text-accent" />
              <span>Order via Instagram DM</span>
            </a>
          </div>

          {/* Prepaid Policy Note */}
          <div className="mt-6 flex items-center gap-2.5 p-3 rounded-lg border border-border/60 bg-surface/30 text-xs text-muted-foreground font-mono">
            <ShieldCheck className="h-4 w-4 text-accent shrink-0" />
            <span>100% Prepaid · ₹{DELIVERY_FEE_INR} Delivery Across India · Defect Replacement Guarantee</span>
          </div>

          {/* Accordion Spec Sheets */}
          <div className="mt-10 space-y-5 border-t border-border/80 pt-8">
            {/* Material & Build */}
            <div>
              <p className="label mb-2 text-accent">
                {isAccessory ? "Material & Hardware Finish" : "Fabric & Build"}
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {isAccessory ? piece.material : piece.fabric}
              </p>
              {piece.finish && (
                <p className="text-xs font-mono text-foreground/80 mt-1">Finish: {piece.finish}</p>
              )}
            </div>

            {/* Fit & Cut */}
            <div>
              <p className="label mb-2 text-accent">Fit, Dimensions &amp; Styling</p>
              <p className="text-sm text-muted-foreground leading-relaxed">{piece.fit}</p>
            </div>

            {/* Wash & Care */}
            <div>
              <p className="label mb-2 text-accent">Care Instructions &amp; Hygiene Policy</p>
              <ul className="space-y-1 text-sm text-muted-foreground">
                {piece.washCare.map((w) => (
                  <li key={w}>— {w}</li>
                ))}
                {isAccessory && (
                  <li className="text-amber-400/90 pt-1 text-xs font-mono">
                    — Hygiene Note: For personal hygiene reasons, ear cuffs &amp; rings cannot be
                    returned or exchanged unless received defective with video proof.
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* "Wear it with" Cross-Selling Row (Complete the Look) */}
      {wearItWithPieces.length > 0 && (
        <section className="px-4 sm:px-6 py-12 sm:py-16 border-t border-border/60 bg-surface/20 max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6 sm:mb-8">
            <div>
              <p className="label text-accent">Style Pairing</p>
              <h2 className="text-display mt-2 text-3xl md:text-5xl italic">Wear it with.</h2>
            </div>
            <span className="font-mono text-[10px] sm:text-xs px-2.5 py-1 rounded-full bg-surface border border-border text-muted-foreground">
              Complete the Look
            </span>
          </div>

          <div className="grid grid-cols-2 gap-x-3.5 gap-y-8 sm:grid-cols-2 md:grid-cols-3 sm:gap-6">
            {wearItWithPieces.map((p) => (
              <ProductCard key={p.slug} piece={p} />
            ))}
          </div>
        </section>
      )}

      {/* Keep Exploring Row */}
      <section className="px-4 sm:px-6 pt-12 pb-28 sm:pt-16 sm:pb-28 md:py-16 border-t border-border/60 max-w-7xl mx-auto">
        <p className="label text-muted-foreground mb-3">Collection Archive</p>
        <h2 className="text-display text-3xl md:text-5xl italic mb-6 sm:mb-8">Keep exploring.</h2>
        <div className="grid grid-cols-2 gap-x-3.5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4 sm:gap-6">
          {keepExploringPieces.map((p) => (
            <ProductCard key={p.slug} piece={p} />
          ))}
        </div>
      </section>

      {/* Mobile Sticky Bottom Add-to-Bag Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border/80 bg-background/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-lg md:hidden shadow-[0_-8px_24px_rgba(0,0,0,0.45)]">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-medium text-foreground truncate">{piece.name}</p>
            <p className="font-mono text-xs text-accent">
              {displayPrice} · {selectedVariant}
            </p>
          </div>
          <Button
            onClick={handleAdd}
            disabled={!inStock}
            className="h-11 px-5 shrink-0 text-xs font-mono uppercase tracking-wider font-semibold"
          >
            {justAdded ? "✓ Added" : "Add to Bag"}
          </Button>
        </div>
      </div>
    </PageShell>
  );
}
