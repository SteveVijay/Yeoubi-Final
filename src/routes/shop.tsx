import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { PageShell } from "@/components/site/page-shell";
import { ProductCard } from "@/components/site/product-card";
import { Reveal } from "@/components/site/motion-bits";
import { buildCollectionJsonLd, PAGES_SEO } from "@/config/seo-content";
import { SHOW_ACCESSORIES } from "@/config/site";
import { pieces } from "@/data/pieces";
import { matchesPriceRange, sortPieces, type PriceRange, type SortOption } from "@/lib/catalog";

export const Route = createFileRoute("/shop")({
  validateSearch: (search: Record<string, unknown>): { cat?: string } => {
    return {
      cat: typeof search.cat === "string" ? search.cat : undefined,
    };
  },
  head: () => ({
    meta: [
      { title: PAGES_SEO.shop.title },
      { name: "description", content: PAGES_SEO.shop.description },
      { name: "keywords", content: PAGES_SEO.shop.keywords?.join(", ") },
      { property: "og:title", content: PAGES_SEO.shop.title },
      { property: "og:description", content: PAGES_SEO.shop.description },
      { property: "og:url", content: "https://yeoubi.in/shop" },
      { name: "twitter:title", content: PAGES_SEO.shop.title },
      { name: "twitter:description", content: PAGES_SEO.shop.description },
    ],
    links: [{ rel: "canonical", href: "https://yeoubi.in/shop" }],
  }),
  component: ShopAllPage,
});

type CategoryFilter = "all" | "tees" | "scarves" | "accessories";

function ShopAllPage() {
  const { cat: initialCat } = Route.useSearch();
  const initialFilter: CategoryFilter =
    initialCat === "tees" || initialCat === "scarves" || (SHOW_ACCESSORIES && initialCat === "accessories")
      ? initialCat
      : "all";

  const [selectedCat, setSelectedCat] = useState<CategoryFilter>(initialFilter);
  const [priceRange, setPriceRange] = useState<PriceRange>("all");
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  useEffect(() => {
    setSelectedCat(initialFilter);
  }, [initialFilter]);

  const teeCount = pieces.filter((p) => p.category === "tees").length;
  const scarfCount = pieces.filter((p) => p.category === "scarves").length;
  const accessoryCount = pieces.filter((p) => p.category === "accessories").length;

  const filteredPieces = useMemo(() => {
    const filtered = pieces.filter((p) => {
      if (selectedCat !== "all" && p.category !== selectedCat) return false;
      return matchesPriceRange(p.price, priceRange);
    });
    return sortPieces(filtered, sortBy);
  }, [selectedCat, priceRange, sortBy]);

  const shopJsonLd = useMemo(
    () =>
      buildCollectionJsonLd({
        name: PAGES_SEO.shop.title,
        description: PAGES_SEO.shop.description,
        url: "https://yeoubi.in/shop",
        items: pieces,
      }),
    []
  );

  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(shopJsonLd) }}
      />
      {/* Header Banner */}
      <section className="px-6 pb-12 pt-28 md:pb-16 md:pt-36 bg-background border-b border-border/60">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-2 mb-3">
            <span className="label font-mono uppercase tracking-widest text-accent">
              Complete Catalog · {pieces.length} Pieces
            </span>
          </div>
          <h1 className="text-display text-4xl sm:text-6xl md:text-8xl italic">
            Shop All.
          </h1>
          <p className="mt-4 max-w-xl text-sm md:text-base text-muted-foreground leading-relaxed">
            {SHOW_ACCESSORIES
              ? "Every piece released by YEOUBI in Kerala, India — heavyweight 240 GSM combed cotton tees, poly-woven satin scarves, and streetwear accessories."
              : "Every piece released by YEOUBI in Kerala, India — heavyweight 240 GSM combed cotton tees & poly-woven satin scarves."}
          </p>
        </div>
      </section>

      {/* Sticky Filter & Control Bar */}
      <div className="sticky top-[51px] sm:top-[55px] md:top-[57px] z-20 border-b border-border/80 bg-background/95 backdrop-blur-md px-4 sm:px-6 py-3 transition-shadow">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          {/* Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 sm:-mx-6 sm:px-6 md:mx-0 md:px-0">
            <button
              type="button"
              onClick={() => setSelectedCat("all")}
              className={`label text-xs px-3.5 py-1.5 rounded-full transition shrink-0 whitespace-nowrap ${
                selectedCat === "all"
                  ? "bg-foreground text-background font-bold"
                  : "bg-surface text-muted-foreground border border-border/50 hover:text-foreground"
              }`}
            >
              All Pieces ({pieces.length})
            </button>
            <button
              type="button"
              onClick={() => setSelectedCat("tees")}
              className={`label text-xs px-3.5 py-1.5 rounded-full transition shrink-0 whitespace-nowrap ${
                selectedCat === "tees"
                  ? "bg-foreground text-background font-bold"
                  : "bg-surface text-muted-foreground border border-border/50 hover:text-foreground"
              }`}
            >
              Yeoubi Original Tees ({teeCount})
            </button>
            <button
              type="button"
              onClick={() => setSelectedCat("scarves")}
              className={`label text-xs px-3.5 py-1.5 rounded-full transition shrink-0 whitespace-nowrap ${
                selectedCat === "scarves"
                  ? "bg-foreground text-background font-bold"
                  : "bg-surface text-muted-foreground border border-border/50 hover:text-foreground"
              }`}
            >
              Scarves ({scarfCount})
            </button>
            {SHOW_ACCESSORIES && accessoryCount > 0 && (
              <button
                type="button"
                onClick={() => setSelectedCat("accessories")}
                className={`label text-xs px-3.5 py-1.5 rounded-full transition shrink-0 whitespace-nowrap ${
                  selectedCat === "accessories"
                    ? "bg-foreground text-background font-bold"
                    : "bg-surface text-muted-foreground border border-border/50 hover:text-foreground"
                }`}
              >
                Accessories ({accessoryCount})
              </button>
            )}
          </div>

          {/* Secondary Controls */}
          <div className="flex items-center justify-between md:justify-end gap-3 pt-2 md:pt-0 border-t border-border/40 md:border-t-0">
            <div className="flex items-center gap-2 min-w-0 flex-1 sm:flex-initial">
              <span className="font-mono text-xs text-muted-foreground hidden sm:inline">Sort:</span>
              <select
                aria-label="Sort products"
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
              <select
                aria-label="Filter by price"
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value as PriceRange)}
                className="w-full sm:w-auto bg-surface border border-border/60 text-foreground font-mono text-base sm:text-xs rounded-md px-2.5 py-2 sm:py-1.5 focus:outline-none"
              >
                <option value="all">All Prices</option>
                <option value="under-500">Under ₹500</option>
                <option value="500-999">₹500 – ₹999</option>
                <option value="1000-plus">₹1,000 &amp; Above</option>
              </select>

              <span className="font-mono text-xs text-muted-foreground hidden sm:inline whitespace-nowrap">
                {filteredPieces.length} {filteredPieces.length === 1 ? "piece" : "pieces"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <section className="px-4 sm:px-6 py-8 sm:py-12 md:py-16 max-w-7xl mx-auto">
        <p className="mb-4 font-mono text-[11px] uppercase tracking-wider text-muted-foreground sm:hidden">
          {filteredPieces.length} {filteredPieces.length === 1 ? "piece" : "pieces"}
        </p>
        {filteredPieces.length === 0 ? (
          <div className="py-24 text-center text-muted-foreground">
            <p className="text-display text-2xl text-foreground">No pieces match this filter.</p>
            <p className="font-mono text-xs text-muted-foreground mt-2">
              Try clearing category or price filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCat("all");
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
