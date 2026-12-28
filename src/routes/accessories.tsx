import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { PageShell } from "@/components/site/page-shell";
import { ProductCard } from "@/components/site/product-card";
import { Reveal } from "@/components/site/motion-bits";
import { buildCollectionJsonLd, PAGES_SEO } from "@/config/seo-content";
import { SHOW_ACCESSORIES } from "@/config/site";
import { pieces } from "@/data/pieces";
import { ACCESSORY_SUBCATEGORIES } from "@/config/drop";
import { matchesPriceRange, sortPieces, type PriceRange, type SortOption } from "@/lib/catalog";

export const Route = createFileRoute("/accessories")({
  validateSearch: (search: Record<string, unknown>): { sub?: string } => {
    return {
      sub: typeof search.sub === "string" ? search.sub : undefined,
    };
  },
  head: () => ({
    meta: [
      { title: PAGES_SEO.accessories.title },
      { name: "description", content: PAGES_SEO.accessories.description },
      { name: "keywords", content: PAGES_SEO.accessories.keywords?.join(", ") },
      { property: "og:title", content: PAGES_SEO.accessories.title },
      { property: "og:description", content: PAGES_SEO.accessories.description },
      { property: "og:url", content: "https://yeoubi.in/accessories" },
      { name: "twitter:title", content: PAGES_SEO.accessories.title },
      { name: "twitter:description", content: PAGES_SEO.accessories.description },
    ],
    links: [{ rel: "canonical", href: "https://yeoubi.in/accessories" }],
  }),
  component: AccessoriesPage,
});

function AccessoriesPage() {
  const { sub: initialSub } = Route.useSearch();
  const [selectedSub, setSelectedSub] = useState<string>(initialSub || "all");
  const [priceRange, setPriceRange] = useState<PriceRange>("all");
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  useEffect(() => {
    setSelectedSub(initialSub || "all");
  }, [initialSub]);

  const accessoryPieces = useMemo(() => {
    return pieces.filter((p) => p.category === "accessories");
  }, []);

  const visibleSubcategories = useMemo(() => {
    return ACCESSORY_SUBCATEGORIES.filter((sub) =>
      accessoryPieces.some((p) => p.subCategory === sub.id)
    );
  }, [accessoryPieces]);

  const filteredPieces = useMemo(() => {
    const filtered = accessoryPieces.filter((p) => {
      if (selectedSub !== "all" && p.subCategory !== selectedSub) return false;
      return matchesPriceRange(p.price, priceRange);
    });
    return sortPieces(filtered, sortBy);
  }, [accessoryPieces, selectedSub, priceRange, sortBy]);

  const accessoriesJsonLd = useMemo(
    () =>
      buildCollectionJsonLd({
        name: PAGES_SEO.accessories.title,
        description: PAGES_SEO.accessories.description,
        url: "https://yeoubi.in/accessories",
        items: accessoryPieces,
      }),
    [accessoryPieces]
  );

  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(accessoriesJsonLd) }}
      />
      {/* Header Banner */}
      <section className="px-6 pb-12 pt-28 md:pb-16 md:pt-36 bg-background border-b border-border/60">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-2 mb-3">
            <span className="label font-mono uppercase tracking-widest text-accent">
              Drop 03 · Hardware Launch
            </span>
            <span className="font-mono text-[9px] px-2 py-0.5 rounded bg-surface border border-border text-foreground">
              Unisex Hardware
            </span>
          </div>
          <h1 className="text-display text-4xl sm:text-6xl md:text-8xl italic">
            Accessories.
          </h1>
          <p className="mt-4 max-w-xl text-sm md:text-base text-muted-foreground leading-relaxed">
            {SHOW_ACCESSORIES && accessoryPieces.length > 0
              ? "Streetwear accessories from Kerala, India: cooling glasses & sculpted chain hardware."
              : "Upcoming Yeoubi accessories — cooling glasses and new chains dropping soon."}
          </p>
        </div>
      </section>

      {!SHOW_ACCESSORIES || accessoryPieces.length === 0 ? (
        <section className="px-6 py-24 max-w-4xl mx-auto text-center">
          <p className="label font-mono uppercase tracking-widest text-accent mb-3">Coming Soon</p>
          <h2 className="text-display text-3xl sm:text-5xl italic text-foreground">
            Cooling glasses &amp; chains dropping soon.
          </h2>
          <p className="mt-4 text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
            We&apos;re curating our new accessories lineup. Explore our 240 GSM tees and satin scarves in the meantime.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/tees"
              className="rounded-full bg-foreground text-background px-6 py-2.5 text-xs font-mono uppercase tracking-wider font-semibold hover:bg-accent transition"
            >
              View All Tees
            </Link>
            <Link
              to="/scarves"
              className="rounded-full border border-border px-6 py-2.5 text-xs font-mono uppercase tracking-wider text-foreground hover:border-foreground transition"
            >
              View All Scarves
            </Link>
          </div>
        </section>
      ) : (
        <>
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
              All Accessories ({accessoryPieces.length})
            </button>
            {visibleSubcategories.map((sub) => {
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
                aria-label="Sort accessories"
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
                aria-label="Filter accessories by price"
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
        </>
      )}
    </PageShell>
  );
}
