import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { Filter, SlidersHorizontal, Sparkles } from "lucide-react";
import { PageShell } from "@/components/site/page-shell";
import { ProductCard } from "@/components/site/product-card";
import { Reveal } from "@/components/site/motion-bits";
import { pieces, type Piece, type AccessorySubCategory } from "@/data/pieces";
import { ACCESSORY_SUBCATEGORIES } from "@/config/drop";

export const Route = createFileRoute("/accessories")({
  validateSearch: (search: Record<string, unknown>): { sub?: string } => {
    return {
      sub: typeof search.sub === "string" ? search.sub : undefined,
    };
  },
  head: () => ({
    meta: [
      { title: "Accessories Hardware · Drop 03 | YEOUBI" },
      {
        name: "description",
        content:
          "Explore Drop 03 Accessories by Yeoubi — cyber-gothic ear cuffs, waist chains, talismans, neck chains and liquid metal rings forged in 316L stainless steel.",
      },
      { property: "og:title", content: "Accessories Hardware · Drop 03 | YEOUBI" },
      {
        property: "og:description",
        content: "Cyber-gothic metal & liquid silver streetwear hardware by YEOUBI.",
      },
    ],
    links: [{ rel: "canonical", href: "https://yeoubi.in/accessories" }],
  }),
  component: AccessoriesPage,
});

type PriceRange = "all" | "under-500" | "500-999" | "1000-plus";
type SortOption = "featured" | "price-asc" | "price-desc" | "number";

function parsePriceNum(priceStr: string): number {
  const cleaned = priceStr.replace(/[^0-9.]/g, "");
  return parseFloat(cleaned) || 0;
}

function AccessoriesPage() {
  const { sub: initialSub } = Route.useSearch();
  const [selectedSub, setSelectedSub] = useState<string>(initialSub || "all");
  const [priceRange, setPriceRange] = useState<PriceRange>("all");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const accessoryPieces = useMemo(() => {
    return pieces.filter((p) => p.category === "accessories");
  }, []);

  const filteredPieces = useMemo(() => {
    return accessoryPieces.filter((p) => {
      // Sub-category filter
      if (selectedSub !== "all" && p.subCategory !== selectedSub) return false;

      // Price filter
      const numPrice = parsePriceNum(p.price);
      if (priceRange === "under-500" && numPrice >= 500) return false;
      if (priceRange === "500-999" && (numPrice < 500 || numPrice >= 1000)) return false;
      if (priceRange === "1000-plus" && numPrice < 1000) return false;

      // Stock filter
      if (inStockOnly && p.status === "sold-out") return false;

      return true;
    }).sort((a, b) => {
      if (sortBy === "price-asc") {
        return parsePriceNum(a.price) - parsePriceNum(b.price);
      }
      if (sortBy === "price-desc") {
        return parsePriceNum(b.price) - parsePriceNum(a.price);
      }
      if (sortBy === "number") {
        return a.code.localeCompare(b.code);
      }
      return 0; // featured default
    });
  }, [accessoryPieces, selectedSub, priceRange, sortBy, inStockOnly]);

  return (
    <PageShell>
      {/* Header Banner */}
      <section className="px-6 pb-12 pt-28 md:pb-16 md:pt-36 bg-background border-b border-border/60">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-2 mb-3">
            <span className="label font-mono uppercase tracking-widest text-accent">
              Drop 03 · Hardware Launch
            </span>
            <span className="font-mono text-[9px] px-2 py-0.5 rounded bg-surface border border-border text-foreground">
              316L Surgical Steel
            </span>
          </div>
          <h1 className="text-display text-4xl sm:text-6xl md:text-8xl italic">
            Accessories.
          </h1>
          <p className="mt-4 max-w-xl text-sm md:text-base text-muted-foreground leading-relaxed">
            Spiky cyber-gothic metal, liquid-chrome finishes, and modular talismans. Ear cuffs with
            zero piercing required, draping waist chains, and sculpted talon rings.
          </p>
        </div>
      </section>

      {/* Filter and Control Bar (Sticky on Mobile) */}
      <div className="sticky top-[51px] sm:top-[55px] md:top-[57px] z-20 border-b border-border/80 bg-background/95 backdrop-blur-md px-4 sm:px-6 py-3 transition-shadow">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          {/* Sub-Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 sm:-mx-6 sm:px-6 md:mx-0 md:px-0">
            <button
              type="button"
              onClick={() => setSelectedSub("all")}
              className={`label text-xs px-3.5 py-1.5 rounded-full transition shrink-0 ${
                selectedSub === "all"
                  ? "bg-foreground text-background font-bold"
                  : "bg-surface text-muted-foreground border border-border/50 hover:text-foreground"
              }`}
            >
              All Hardware ({accessoryPieces.length})
            </button>
            {ACCESSORY_SUBCATEGORIES.map((sub) => {
              const count = accessoryPieces.filter((p) => p.subCategory === sub.id).length;
              return (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => setSelectedSub(sub.id)}
                  className={`label text-xs px-3.5 py-1.5 rounded-full transition shrink-0 whitespace-nowrap ${
                    selectedSub === sub.id
                      ? "bg-foreground text-background font-bold"
                      : "bg-surface text-muted-foreground border border-border/50 hover:text-foreground"
                  }`}
                >
                  {sub.name} ({count})
                </button>
              );
            })}
          </div>

          {/* Secondary Controls (Sort & Filter triggers) */}
          <div className="flex items-center justify-between md:justify-end gap-3 pt-2 md:pt-0 border-t border-border/40 md:border-t-0">
            <div className="flex items-center gap-2 min-w-0 flex-1 sm:flex-initial">
              <span className="font-mono text-xs text-muted-foreground hidden sm:inline">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="w-full sm:w-auto bg-surface border border-border/60 text-foreground font-mono text-base sm:text-xs rounded-md px-2.5 py-2 sm:py-1.5 focus:outline-none"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="number">Piece Number (N°)</option>
              </select>
            </div>

            <div className="flex items-center gap-2 min-w-0 flex-1 sm:flex-initial">
              {/* Price bracket filter */}
              <select
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value as PriceRange)}
                className="w-full sm:w-auto bg-surface border border-border/60 text-foreground font-mono text-base sm:text-xs rounded-md px-2.5 py-2 sm:py-1.5 focus:outline-none"
              >
                <option value="all">All Prices</option>
                <option value="under-500">Under ₹500</option>
                <option value="500-999">₹500 – ₹999</option>
                <option value="1000-plus">₹1,000 &amp; Above</option>
              </select>

              <span className="font-mono text-xs text-muted-foreground hidden sm:inline">
                {filteredPieces.length} pieces
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <section className="px-4 sm:px-6 py-8 sm:py-12 md:py-16 max-w-7xl mx-auto">
        {filteredPieces.length === 0 ? (
          <div className="py-24 text-center text-muted-foreground">
            <p className="text-display text-2xl text-foreground">No pieces match this filter.</p>
            <p className="font-mono text-xs text-muted-foreground mt-2">
              Try clearing price or sub-category filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedSub("all");
                setPriceRange("all");
              }}
              className="mt-6 label border-b border-foreground pb-1 hover:text-accent"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-x-3.5 gap-y-8 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-3 xl:grid-cols-4 md:gap-y-14">
            {filteredPieces.map((p, i) => (
              <Reveal key={p.slug} delay={Math.min(i * 0.04, 0.4)}>
                <ProductCard piece={p} priority={i < 4} />
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </PageShell>
  );
}
