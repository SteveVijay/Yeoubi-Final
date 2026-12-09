import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { PageShell } from "@/components/site/page-shell";
import { ProductCard } from "@/components/site/product-card";
import { Reveal } from "@/components/site/motion-bits";
import { buildCollectionJsonLd, PAGES_SEO } from "@/config/seo-content";
import { pieces } from "@/data/pieces";
import { sortPieces, type SortOption } from "@/lib/catalog";

export const Route = createFileRoute("/scarves")({
  head: () => ({
    meta: [
      { title: PAGES_SEO.scarves.title },
      { name: "description", content: PAGES_SEO.scarves.description },
      { name: "keywords", content: PAGES_SEO.scarves.keywords?.join(", ") },
      { property: "og:title", content: PAGES_SEO.scarves.title },
      { property: "og:description", content: PAGES_SEO.scarves.description },
      { property: "og:url", content: "https://yeoubi.in/scarves" },
      { name: "twitter:title", content: PAGES_SEO.scarves.title },
      { name: "twitter:description", content: PAGES_SEO.scarves.description },
    ],
    links: [{ rel: "canonical", href: "https://yeoubi.in/scarves" }],
  }),
  component: ScarvesPage,
});

function ScarvesPage() {
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  const scarfPieces = useMemo(() => {
    const base = pieces.filter((p) => p.category === "scarves");
    return sortPieces(base, sortBy);
  }, [sortBy]);

  const scarvesJsonLd = useMemo(
    () =>
      buildCollectionJsonLd({
        name: PAGES_SEO.scarves.title,
        description: PAGES_SEO.scarves.description,
        url: "https://yeoubi.in/scarves",
        items: scarfPieces,
      }),
    [scarfPieces]
  );

  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(scarvesJsonLd) }}
      />
      {/* Header Banner */}
      <section className="px-6 pb-12 pt-28 md:pb-16 md:pt-36 bg-background border-b border-border/60">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-2 mb-3">
            <span className="label font-mono uppercase tracking-widest text-accent">
              Poly-Woven Liquid Satin
            </span>
            <span className="font-mono text-[9px] px-2 py-0.5 rounded bg-surface border border-border text-foreground">
              55×55 cm &amp; 80×80 cm
            </span>
          </div>
          <h1 className="text-display text-4xl sm:text-6xl md:text-8xl italic">
            Satin Scarves.
          </h1>
          <p className="mt-4 max-w-xl text-sm md:text-base text-muted-foreground leading-relaxed">
            High-sheen poly-woven satin with anti-fray baby-hem edges. Wear as a bandana, head-tie,
            neck drape, trouser sash, or bag accent. Available in 55×55 cm (₹249) and 80×80 cm (₹299).
          </p>
        </div>
      </section>

      {/* Sticky Control Bar */}
      <div className="sticky top-[51px] sm:top-[55px] md:top-[57px] z-20 border-b border-border/80 bg-background/95 backdrop-blur-md px-4 sm:px-6 py-3 transition-shadow">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="label text-xs px-3.5 py-1.5 rounded-full bg-foreground text-background font-bold">
              All Scarves ({scarfPieces.length})
            </span>
            <span className="hidden sm:inline-block label text-[10px] px-3 py-1 rounded-full bg-surface border border-border/60 text-muted-foreground">
              2 Modular Sizes
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-muted-foreground hidden sm:inline">Sort:</span>
              <select
                aria-label="Sort scarves"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="bg-surface border border-border/60 text-foreground font-mono text-base sm:text-xs rounded-md px-2.5 py-2 sm:py-1.5 focus:outline-none"
              >
                <option value="featured">Featured Order</option>
                <option value="number">Piece Number (N°)</option>
                <option value="name">Alphabetical</option>
              </select>
            </div>
            <span className="font-mono text-xs text-muted-foreground hidden sm:inline">
              {scarfPieces.length} pieces
            </span>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <section className="px-4 sm:px-6 py-8 sm:py-12 md:py-16 max-w-7xl mx-auto">
        <div className="grid grid-cols-2 gap-x-3.5 gap-y-8 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-3 xl:grid-cols-4 md:gap-y-14">
          {scarfPieces.map((p, i) => (
            <Reveal key={p.slug} delay={Math.min(i * 0.04, 0.4)}>
              <ProductCard piece={p} priority={i < 4} />
            </Reveal>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
