import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Ruler, Sparkles } from "lucide-react";

import { PageShell } from "@/components/site/page-shell";
import { PAGES_SEO } from "@/config/seo-content";
import { pieces } from "@/data/pieces";
import {
  HowToMeasure,
  NecklaceLengthTable,
  RingSizeChartTable,
  ScarfSizeChartTable,
  SizeChartTable,
  SizeHelpNote,
  WaistChainSizeChartTable,
} from "@/components/site/size-chart-table";
import { DROP2_TEE_SIZE_CHART, RING_SIZE_CHART, SCARF_SIZE_CHART, TEE_SIZE_CHART } from "@/data/size-chart";
import { Reveal } from "@/components/site/motion-bits";

export const Route = createFileRoute("/size-chart")({
  head: () => ({
    meta: [
      { title: PAGES_SEO.sizeChart.title },
      { name: "description", content: PAGES_SEO.sizeChart.description },
      { name: "keywords", content: PAGES_SEO.sizeChart.keywords?.join(", ") },
      { property: "og:title", content: PAGES_SEO.sizeChart.title },
      { property: "og:description", content: PAGES_SEO.sizeChart.description },
      { name: "twitter:title", content: PAGES_SEO.sizeChart.title },
      { name: "twitter:description", content: PAGES_SEO.sizeChart.description },
    ],
    links: [{ rel: "canonical", href: "https://yeoubi.in/size-chart" }],
  }),
  component: SizeChartPage,
});

const ALL_SIZE_TABS = [
  { id: "tees", label: "Streetwear Tees" },
  { id: "rings", label: "Rings (Free Size)" },
  { id: "waist", label: "Waist & Hip Chains" },
  { id: "necklaces", label: "Necklaces & Rosaries" },
  { id: "scarves", label: "Satin Scarves" },
] as const;

type SizeTabId = (typeof ALL_SIZE_TABS)[number]["id"];

function SizeChartPage() {
  const hasRings = pieces.some((p) => p.subCategory === "rings");
  const hasWaist = pieces.some((p) => p.subCategory === "waist-chains");
  const hasNecklaces = pieces.some((p) => p.subCategory === "necklaces");
  const SIZE_TABS = ALL_SIZE_TABS.filter((t) => {
    if (t.id === "rings") return hasRings;
    if (t.id === "waist") return hasWaist;
    if (t.id === "necklaces") return hasNecklaces;
    return true;
  });
  const [activeTab, setActiveTab] = useState<SizeTabId>("tees");

  // Interactive Size Helper Calculator
  const [userChest, setUserChest] = useState<number>(40);
  const [userFingerMm, setUserFingerMm] = useState<number>(16.0);

  const recommendedTeeSize =
    userChest <= 38
      ? "XS"
      : userChest <= 40
        ? "S"
        : userChest <= 42
          ? "M"
          : userChest <= 45
            ? "L"
            : userChest <= 48
              ? "XL"
              : "2XL";

  const recommendedRing =
    RING_SIZE_CHART.find((r) => Math.abs(r.diameterMm - userFingerMm) < 0.4) || RING_SIZE_CHART[3];

  return (
    <PageShell>
      <section className="px-6 pb-12 pt-28 md:pb-16 md:pt-36 max-w-6xl mx-auto">
        <p className="label text-accent font-mono uppercase tracking-widest">(09) — Precision Fit</p>
        <h1 className="text-display mt-3 text-5xl sm:text-7xl md:text-8xl italic">Fit guide.</h1>
        <p className="mt-4 max-w-xl text-sm md:text-base text-muted-foreground leading-relaxed">
          All Yeoubi streetwear tees are unisex — Drop 02 features an oversized drop-shoulder fit and
          Originals carry a signature boxy cut, alongside 55×55 cm and 80×80 cm satin scarves.
        </p>

        {/* Category Navigation Pills */}
        <div className="mt-8 flex items-center gap-2 overflow-x-auto no-scrollbar border-b border-border/80 pb-3">
          {SIZE_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`label text-xs px-4 py-2 rounded-full transition shrink-0 ${
                activeTab === tab.id
                  ? "bg-foreground text-background font-bold shadow"
                  : "bg-surface text-muted-foreground border border-border/60 hover:text-foreground"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* Interactive Quick Fit Calculator */}
      <section className="px-6 pb-12 max-w-6xl mx-auto">
        <div className="rounded-xl border border-accent/40 bg-accent/5 p-6 md:p-8">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="h-4 w-4 text-accent" />
            <span className="font-mono text-xs uppercase tracking-widest text-accent font-semibold">
              Interactive Size Assistant
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {activeTab === "rings" ? (
              <div>
                <p className="text-sm font-medium text-foreground mb-2">
                  Select your finger inside diameter ({userFingerMm.toFixed(1)} mm):
                </p>
                <input
                  type="range"
                  min="15.0"
                  max="19.3"
                  step="0.3"
                  value={userFingerMm}
                  onChange={(e) => setUserFingerMm(parseFloat(e.target.value))}
                  className="w-full accent-accent cursor-pointer"
                />
                <div className="flex justify-between text-[11px] font-mono text-muted-foreground mt-1">
                  <span>15.0 mm (Size 7)</span>
                  <span>17.3 mm (Size 14)</span>
                  <span>19.3 mm (Size 20)</span>
                </div>
              </div>
            ) : (
              <div>
                <p className="text-sm font-medium text-foreground mb-2">
                  Select your chest measurement around fullest point ({userChest} inches):
                </p>
                <input
                  type="range"
                  min="36"
                  max="52"
                  value={userChest}
                  onChange={(e) => setUserChest(parseInt(e.target.value))}
                  className="w-full accent-accent cursor-pointer"
                />
                <div className="flex justify-between text-[11px] font-mono text-muted-foreground mt-1">
                  <span>36"</span>
                  <span>44"</span>
                  <span>52"</span>
                </div>
              </div>
            )}

            <div className="rounded-lg bg-surface p-4 border border-border/70">
              <span className="label text-[10px] text-muted-foreground uppercase">Recommended Size</span>
              {activeTab === "rings" ? (
                <div>
                  <p className="font-mono text-2xl font-bold text-accent mt-1">
                    Free Size (Adjustable)
                  </p>
                  <p className="text-xs text-muted-foreground font-mono mt-1">
                    Open-cuff ring flexes across ~15.0 mm – 18.0 mm (approx. India Size {recommendedRing.indiaSize} / US {recommendedRing.usSize}).
                  </p>
                </div>
              ) : (
                <div>
                  <p className="font-mono text-2xl font-bold text-accent mt-1">
                    {recommendedTeeSize}
                  </p>
                  <p className="text-xs text-muted-foreground font-mono mt-1">
                    For an oversized drop-shoulder look, take your recommended size. For a standard fit, size down one tier.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Tab Specific Tables */}
      <section className="px-6 pb-16 max-w-6xl mx-auto space-y-12">
        {activeTab === "tees" && (
          <>
            <div>
              <p className="label mb-4 text-accent">Drop 02 Tees — Unisex Oversized Fit (Inches, Flat)</p>
              <SizeChartTable rows={DROP2_TEE_SIZE_CHART} unit="inches" />
            </div>
            <div>
              <p className="label mb-4">Originals (Drop 01) Tees — Boxy Fit (Inches, Flat)</p>
              <SizeChartTable rows={TEE_SIZE_CHART} unit="inches" />
            </div>
          </>
        )}

        {activeTab === "rings" && (
          <div>
            <p className="label mb-4 text-accent">
              Drop 03 Rings — Free Size Open Adjustable Fit (Reference Diameter Range)
            </p>
            <RingSizeChartTable />
          </div>
        )}

        {activeTab === "waist" && (
          <div>
            <p className="label mb-4 text-accent">Drop 03 Waist &amp; Hip Chains — Length &amp; Drape Options</p>
            <WaistChainSizeChartTable />
          </div>
        )}

        {activeTab === "necklaces" && (
          <div>
            <p className="label mb-4 text-accent">Drop 03 Necklaces &amp; Chains — Length Placement</p>
            <NecklaceLengthTable />
          </div>
        )}

        {activeTab === "scarves" && (
          <div>
            <p className="label mb-4 text-accent">Poly-Woven Satin Scarves (Dimensions &amp; Styling Guide)</p>
            <ScarfSizeChartTable rows={SCARF_SIZE_CHART} />
          </div>
        )}
      </section>

      {/* How to Measure Instructions */}
      <section className="px-6 pb-20 max-w-6xl mx-auto border-t border-border/80 pt-12">
        <p className="label mb-6 text-accent">How to measure accurately</p>
        <HowToMeasure />
      </section>

      {/* Help Banner */}
      <section className="px-6 pb-24 md:pb-32 max-w-6xl mx-auto">
        <div className="rounded-lg border border-border bg-surface p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h4 className="text-display text-2xl italic">Still unsure about your sizing?</h4>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">
              DM us your usual brand size or finger measurement and our studio team will help you pick before ordering.
            </p>
          </div>
          <Link
            to="/contact"
            className="rounded-md bg-foreground text-background px-5 py-2.5 font-mono text-xs uppercase tracking-wider font-semibold hover:bg-accent transition shrink-0 text-center"
          >
            DM Studio Team →
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
