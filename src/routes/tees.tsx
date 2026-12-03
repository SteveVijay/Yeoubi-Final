import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { PageShell } from "@/components/site/page-shell";
import { ProductCard } from "@/components/site/product-card";
import { Reveal } from "@/components/site/motion-bits";
import { pieces } from "@/data/pieces";

export const Route = createFileRoute("/tees")({
  head: () => ({
    meta: [
      { title: "Yeoubi Original Tees · 240 GSM Streetwear | YEOUBI" },
      {
        name: "description",
        content:
          "Shop Yeoubi Original Tees — 240 GSM combed ring-spun cotton streetwear t-shirts in boxy and oversized fits.",
      },
      { property: "og:title", content: "Yeoubi Original Tees | YEOUBI" },
      {
        property: "og:description",
        content: "Heavyweight 240 GSM cotton tees cut for everyday wear.",
      },
    ],
    links: [{ rel: "canonical", href: "https://yeoubi.in/tees" }],
  }),
  component: TeesPage,
});

type FitFilter = "all" | "drop-01" | "drop-02";
type SortOption = "featured" | "price-asc" | "price-desc" | "number";

function parsePriceNum(priceStr: string): number {
  const cleaned = priceStr.replace(/[^0-9.]/g, "");
  return parseFloat(cleaned) || 0;
}

function TeesPage() {
  const [fitFilter, setFitFilter] = useState<FitFilter>("all");
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  const teePieces = useMemo(() => {
    return pieces.filter((p) => p.category === "tees");
  }, []);

  const drop1Count = teePieces.filter((p) => p.drop === "drop-01").length;
  const drop2Count = teePieces.filter((p) => p.drop === "drop-02").length;

  const filteredPieces = useMemo(() => {
    return teePieces
      .filter((p) => {
        if (fitFilter !== "all" && p.drop !== fitFilter) return false;
        return true;
      })
      .sort((a, b) => {
        if (sortBy === "price-asc") {
          return parsePriceNum(a.price) - parsePriceNum(b.price);
        }
        if (sortBy === "price-desc") {
          return parsePriceNum(b.price) - parsePriceNum(a.price);
        }
        if (sortBy === "number") {
          return a.code.localeCompare(b.code);
        }
        return 0;
      });
  }, [teePieces, fitFilter, sortBy]);

  return (
    <PageShell>
      {/* Header Banner */}
      <section className="px-6 pb-12 pt-28 md:pb-16 md:pt-36 bg-background border-b border-border/60">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-2 mb-3">
            <span className="label font-mono uppercase tracking-widest text-accent">
              240 GSM Combed Cotton
            </span>
            <span className="font-mono text-[9px] px-2 py-0.5 rounded bg-surface border border-border text-foreground">
              Unisex · XS–2XL
            </span>
          </div>
          <h1 className="text-display text-4xl sm:text-6xl md:text-8xl italic">
            Yeoubi Original Tees.
          </h1>
          <div className="mt-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <p className="max-w-xl text-sm md:text-base text-muted-foreground leading-relaxed">
              Heavyweight 240 GSM ring-spun cotton jersey, pre-shrunk and garment-washed.
              Available in structured boxy originals and oversized dropped-shoulder silhouettes.
            </p>
            <Link
              to="/size-chart"
              className="label border-b border-foreground pb-1 hover:text-accent self-start sm:self-auto transition-colors shrink-0"
            >
              Size &amp; Fit Guide →
            </Link>
          </div>
        </div>
      </section>

      {/* Sticky Filter & Control Bar */}
      <div className="sticky top-[59px] sm:top-[63px] md:top-[71px] z-20 border-b border-border/80 bg-background/95 backdrop-blur-md px-4 sm:px-6 py-3 transition-shadow">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          {/* Fit / Series Pills */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 sm:-mx-6 sm:px-6 md:mx-0 md:px-0">
            <button
              type="button"
              onClick={() => setFitFilter("all")}
              className={`label text-xs px-3.5 py-1.5 rounded-full transition shrink-0 whitespace-nowrap ${
                fitFilter === "all"
                  ? "bg-foreground text-background font-bold"
                  : "bg-surface text-muted-foreground border border-border/50 hover:text-foreground"
              }`}
            >
              All Tees ({teePieces.length})
            </button>
            <button
              type="button"
              onClick={() => setFitFilter("drop-02")}
              className={`label text-xs px-3.5 py-1.5 rounded-full transition shrink-0 whitespace-nowrap ${
                fitFilter === "drop-02"
                  ? "bg-foreground text-background font-bold"
                  : "bg-surface text-muted-foreground border border-border/50 hover:text-foreground"
              }`}
            >
              Oversize Fit · Street Heat ({drop2Count})
            </button>
            <button
              type="button"
              onClick={() => setFitFilter("drop-01")}
              className={`label text-xs px-3.5 py-1.5 rounded-full transition shrink-0 whitespace-nowrap ${
                fitFilter === "drop-01"
                  ? "bg-foreground text-background font-bold"
                  : "bg-surface text-muted-foreground border border-border/50 hover:text-foreground"
              }`}
            >
              Boxy Fit · Originals ({drop1Count})
            </button>
          </div>

          {/* Sort Controls */}
          <div className="flex items-center justify-between md:justify-end gap-3 pt-2 md:pt-0 border-t border-border/40 md:border-t-0">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-muted-foreground hidden sm:inline">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="bg-surface border border-border/60 text-foreground font-mono text-base sm:text-xs rounded-md px-2.5 py-2 sm:py-1.5 focus:outline-none"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="number">Piece Number (N°)</option>
              </select>
            </div>
            <span className="font-mono text-xs text-muted-foreground hidden sm:inline">
              {filteredPieces.length} pieces
            </span>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <section className="px-4 sm:px-6 py-8 sm:py-12 md:py-16 max-w-7xl mx-auto">
        <div className="grid grid-cols-2 gap-x-3.5 gap-y-8 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-3 xl:grid-cols-4 md:gap-y-14">
          {filteredPieces.map((p, i) => (
            <Reveal key={p.slug} delay={Math.min(i * 0.04, 0.4)}>
              <ProductCard piece={p} priority={i < 4} />
            </Reveal>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
