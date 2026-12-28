import { createFileRoute } from "@tanstack/react-router";
import { motion, useReducedMotion, useScroll, useTransform, useSpring } from "motion/react";
import { useRef, useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Reveal, SplitWords } from "@/components/site/motion-bits";
import { PageShell } from "@/components/site/page-shell";
import { Preloader } from "@/components/site/preloader";
import { HorizontalCollection } from "@/components/site/horizontal-collection";
import { CampaignInterlude } from "@/components/site/campaign-interlude";
import { DropCountdown } from "@/components/site/drop-countdown";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import heroAsset from "../assets/file_00000000797c71fb9635a0cb22a3665b (1).webp";
import heroSkyBg from "@/assets/hero-sky-bg.jpg";
import heroLeftFigure from "@/assets/hero-left-figure.png";
import heroRightFigure from "@/assets/hero-right-figure.png";
import manifestoBg from "@/assets/manifesto-bg.jpg";
import editorialTees from "@/assets/editorial-tees.webp";

const CAMPAIGN_TEES_AVIF_SRCSET =
  "/images/campaign-tees/banner-1280.avif 1280w, /images/campaign-tees/banner-1920.avif 1920w, /images/campaign-tees/banner-2560.avif 2560w";
const CAMPAIGN_TEES_WEBP_SRCSET =
  "/images/campaign-tees/banner-1280.webp 1280w, /images/campaign-tees/banner-1920.webp 1920w, /images/campaign-tees/banner-2560.webp 2560w";
const CAMPAIGN_TEES_JPG_SRCSET =
  "/images/campaign-tees/banner-1280.jpg 1280w, /images/campaign-tees/banner-1920.jpg 1920w, /images/campaign-tees/banner-2560.jpg 2560w";
import { buildCollectionJsonLd, PAGES_SEO } from "@/config/seo-content";
import { CHRISTMAS_MODE, SHOW_ACCESSORIES, WINTER_DISCOUNT_PERCENT, WINTER_PROMO_CODE } from "@/config/site";
import { pieces } from "@/data/pieces";
import { subscribeToDropList } from "@/lib/firebase";
import { scrollToId } from "@/lib/scroll";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: PAGES_SEO.home.title },
      { name: "description", content: PAGES_SEO.home.description },
      { name: "keywords", content: PAGES_SEO.home.keywords?.join(", ") },
      { property: "og:title", content: PAGES_SEO.home.title },
      { property: "og:description", content: PAGES_SEO.home.description },
      { property: "og:url", content: "https://yeoubi.in" },
      { name: "twitter:title", content: PAGES_SEO.home.title },
      { name: "twitter:description", content: PAGES_SEO.home.description },
    ],
    links: [
      { rel: "canonical", href: "https://yeoubi.in" },
      {
        rel: "preload",
        as: "image",
        href: "/images/campaign-tees/banner-1920.webp",
        imageSrcSet: CAMPAIGN_TEES_WEBP_SRCSET,
        imageSizes: "100vw",
      },
    ],
  }),
  component: Index,
});

/* ---------- newsletter dialog ---------- */

function NewsletterDialog({
  open,
  onOpenChange,
  title = "Get on the drop list",
  description = "Be first to hear when the next Yeoubi piece lands.",
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  title?: string;
  description?: string;
}) {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      toast.error("Please enter a valid email");
      return;
    }
    setSubmitting(true);
    try {
      await subscribeToDropList(email);
      toast.success("You're on the list.", {
        description: "We'll write when the next piece drops.",
      });
      setEmail("");
      onOpenChange(false);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Could not save email. Please try again.";
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-display text-2xl">{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit} className="mt-2 flex flex-col gap-3">
          <Input
            type="email"
            required
            placeholder="you@somewhere.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoFocus
          />
          <DialogFooter>
            <Button type="submit" disabled={submitting}>
              {submitting ? "Adding…" : "Notify me"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

/* ---------- hero (Exact 1:1 match to original design reference) ---------- */

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isFirstLoad] = useState(() => {
    if (typeof window === "undefined") return true;
    return !(window as Window & { __yeoubiLoaded?: boolean }).__yeoubiLoaded;
  });

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.0001,
  });

  const y = useTransform(smoothProgress, [0, 1], ["0%", "4%"]);
  const scale = useTransform(smoothProgress, [0, 1], [1, 1.04]);

  const enterDelay = isFirstLoad ? 1.75 : 0.15;
  const enterDuration = isFirstLoad ? 1.85 : 1.35;
  const settleDelay = enterDelay + enterDuration - 0.35;
  const headlineBaseDelay = isFirstLoad ? 1.85 : 0.08;

  return (
    <section ref={ref} className="grain relative min-h-[100svh] flex flex-col w-full overflow-hidden bg-background">
      <motion.div
        style={{ y, scale, transformOrigin: "center center" }}
        className="absolute inset-0 will-change-transform transform-gpu"
      >
        {prefersReducedMotion ? (
          <img
            src={heroAsset}
            alt="Yeoubi campaign"
            className="h-full w-full object-cover object-[20%_35%] md:object-[center_32%]"
            width={1920}
            height={1200}
          />
        ) : (
          <>
            {/* 1. Clean landscape/sky field plate behind both entering figures */}
            <img
              src={heroSkyBg}
              alt=""
              aria-hidden="true"
              className="h-full w-full object-cover object-[20%_35%] md:object-[center_32%]"
              width={1920}
              height={1200}
            />

            {/* 2. Left figure gliding in from outside the left edge */}
            <motion.img
              src={heroLeftFigure}
              alt=""
              aria-hidden="true"
              initial={{ x: "-46%", y: "-3%", scale: 0.96, opacity: 0.6 }}
              animate={{ x: "0%", y: "0%", scale: 1, opacity: 1 }}
              transition={{
                duration: enterDuration,
                delay: enterDelay,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[20%_35%] md:object-[center_32%] will-change-transform transform-gpu"
              width={1920}
              height={1200}
            />

            {/* 3. Right figure gliding in from outside the right edge */}
            <motion.img
              src={heroRightFigure}
              alt=""
              aria-hidden="true"
              initial={{ x: "54%", y: "-3%", scale: 0.96, opacity: 0.6 }}
              animate={{ x: "0%", y: "0%", scale: 1, opacity: 1 }}
              transition={{
                duration: enterDuration,
                delay: enterDelay + 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[20%_35%] md:object-[center_32%] will-change-transform transform-gpu"
              width={1920}
              height={1200}
            />

            {/* 4. Seamless lock-in fade onto the exact unaltered OG hero painting */}
            <motion.img
              src={heroAsset}
              alt="Yeoubi campaign"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.65, delay: settleDelay, ease: "easeOut" }}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[20%_35%] md:object-[center_32%]"
              width={1920}
              height={1200}
            />
          </>
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-transparent to-background/80" />
      </motion.div>

      <div className="relative z-10 flex flex-1 flex-col justify-between px-4 pb-8 pt-20 sm:px-6 sm:pb-12 sm:pt-28 md:pt-28 md:pb-16">
        <div className="flex items-start justify-between">
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 2.2 }}
            className="label mt-1 text-[10px] sm:text-[11px] tracking-[0.16em] text-white/85 drop-shadow-[0_1px_8px_rgba(0,0,0,0.65)]"
          >
            {CHRISTMAS_MODE
              ? "(04) — WINTER ✦ IT'S TIMEEEEEEEEEEE"
              : "(04) — DRP'01–03 · ARCHIVE '26"}
          </motion.p>
          <motion.p
            className="label hidden md:block max-w-[28ch] text-right text-white/75"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 2.4 }}
          >
            {SHOW_ACCESSORIES ? (
              <>
                HEATED TEES, SATIN SCARVES <br />
                &amp; ACCESSORIES. <br />
                CUT FOR EVERYONE.
              </>
            ) : (
              <>
                HEATED TEES &amp; SATIN SCARVES. <br />
                CUT FOR EVERYONE.
              </>
            )}
          </motion.p>
        </div>

        <div>
          <h1 className="text-display font-medium md:font-semibold text-[13vw] sm:text-[13vw] md:text-[11vw] lg:text-[10.5vw] leading-[0.92] tracking-tight pt-1 pb-3 sm:pb-4 md:pb-6 overflow-visible">
            <SplitWords text="Quiet" delay={headlineBaseDelay} />
            <br />
            <span className="inline-block italic text-accent">
              <SplitWords text="garments," delay={headlineBaseDelay + 0.08} />
            </span>{" "}
            <SplitWords text="restless" delay={headlineBaseDelay + 0.16} />
            <br />
            <SplitWords text="people." delay={headlineBaseDelay + 0.24} />
          </h1>
          <motion.div
            className="mt-4 sm:mt-6 flex flex-col gap-3 sm:gap-4 sm:flex-row sm:items-end sm:justify-between md:mt-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 2.6 }}
          >
            <button
              type="button"
              onClick={() => scrollToId("tees")}
              className="group flex flex-wrap items-center gap-3.5 sm:gap-6 text-left transition-colors"
            >
              <span className="label flex items-center gap-1.5 rounded-full border border-white/20 bg-background/50 px-3.5 py-2 sm:py-1.5 backdrop-blur-md text-white group-hover:border-accent group-hover:text-accent transition-all">
                <span>EXPLORE DROPS</span>
                <span className="inline-block transition-transform duration-300 group-hover:translate-y-0.5">↓</span>
              </span>
              <span className="label font-mono text-[10px] sm:text-[11px] leading-snug text-white/80 group-hover:text-white transition-colors">
                STREETWEAR BUILT <br className="hidden sm:inline" /> FOR THE LONG WALK HOME.
              </span>
            </button>
            <div className="flex items-center gap-2">
              <span className="label font-mono text-[10px] text-muted-foreground">
                (DROP 01 &amp; 02 · 12 PIECES)
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ---------- marquee ---------- */

function Marquee() {
  const line = CHRISTMAS_MODE
    ? [
        "December Edit",
        "✦",
        `Winter ${WINTER_DISCOUNT_PERCENT}% Off · ${WINTER_PROMO_CODE}`,
        "·",
        "Drop 02 Live",
        "·",
        "Satin Scarves",
        "·",
        "240 GSM Cotton",
        "·",
        "Yeoubi Originals",
        "·",
        ...(SHOW_ACCESSORIES ? ["Accessories", "·"] : []),
      ]
    : [
        "Drop 02 Live",
        "·",
        "Satin Scarves",
        "·",
        "240 GSM Cotton",
        "·",
        "Yeoubi Originals",
        "·",
        "Unisex",
        "·",
        ...(SHOW_ACCESSORIES ? ["Accessories", "·"] : []),
        "여우비",
        "·",
      ];
  const items = Array.from({ length: 4 }).flatMap(() => line);

  return (
    <section className="border-y border-border/80 bg-surface/30 py-2.5 sm:py-3.5 md:py-6 overflow-hidden backdrop-blur-sm select-none">
      <div className="flex w-max hover:[animation-play-state:paused]">
        <div className="flex shrink-0 items-center whitespace-nowrap animate-marquee will-change-transform">
          {items.map((w, i) => (
            <span
              key={`t1-${i}`}
              className={`text-display text-[1.45rem] sm:text-[1.85rem] md:text-7xl lg:text-[5.2rem] leading-none px-3.5 sm:px-4 md:px-8 ${
                w === "여우비" || w === "Yeoubi Originals" || w === "December Edit"
                  ? "italic text-accent drop-shadow-sm"
                  : "text-foreground/90"
              }`}
            >
              {w}
            </span>
          ))}
        </div>
        <div className="flex shrink-0 items-center whitespace-nowrap animate-marquee will-change-transform">
          {items.map((w, i) => (
            <span
              key={`t2-${i}`}
              className={`text-display text-[1.45rem] sm:text-[1.85rem] md:text-7xl lg:text-[5.2rem] leading-none px-3.5 sm:px-4 md:px-8 ${
                w === "여우비" || w === "Yeoubi Originals" || w === "December Edit"
                  ? "italic text-accent drop-shadow-sm"
                  : "text-foreground/90"
              }`}
            >
              {w}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- manifesto (Exact original copy, locked) ---------- */

function ManifestoWord({
  word,
  index,
  total,
  scrollYProgress,
}: {
  word: string;
  index: number;
  total: number;
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const start = index / total;
  const end = Math.min(1, start + 2 / total);
  const opacity = useTransform(scrollYProgress, [start, end], [0.18, 1]);
  const y = useTransform(scrollYProgress, [start, end], [4, 0]);

  return (
    <motion.span
      style={{ opacity, y }}
      className="inline-block pr-[0.24em] will-change-[opacity,transform]"
    >
      {word}
    </motion.span>
  );
}

function Manifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "center center"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.0005,
  });

  const bgY = useTransform(smoothProgress, [0, 1], ["-4%", "4%"]);
  const bgScale = useTransform(smoothProgress, [0, 1], [1, 1.02]);

  const line1 = "We make one thing at a time. We make art speak — cut".split(" ");
  const line2 = "once, refined ten times, then left alone. Yeoubi is a Korean".split(" ");
  const line3 = "word for the light rain that falls while the sun is still out.".split(" ");
  const line4 = "A quiet weather. A quiet wardrobe.".split(" ");

  const allWords = [...line1, ...line2, ...line3, ...line4];
  const total = allWords.length;

  let currentIndex = 0;

  return (
    <section id="manifesto" ref={ref} className="relative overflow-hidden px-6 py-10 sm:py-14 md:py-16 bg-background">
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 pointer-events-none will-change-transform transform-gpu"
      >
        <img
          src={manifestoBg}
          alt="Yeoubi campaign landscape"
          className="h-full w-full object-cover object-[center_35%]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-background/55 md:bg-background/45" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/85 via-background/40 to-background/60" />
      </motion.div>

      <div className="relative z-10 w-full">
        <p className="label mb-3 sm:mb-4 md:mb-6 text-accent">(02) — Manifesto</p>
        <p className="text-display text-[2.2rem] leading-[1.2] sm:text-[3.1rem] sm:leading-[1.15] md:text-[3.85vw] lg:text-[3.95vw] md:leading-[1.1] max-w-none text-left drop-shadow-[0_2px_16px_rgba(0,0,0,0.9)]">
          <span className="inline md:block">
            {line1.map((w) => {
              const idx = currentIndex++;
              return (
                <ManifestoWord
                  key={`l1-${idx}`}
                  word={w}
                  index={idx}
                  total={total}
                  scrollYProgress={smoothProgress}
                />
              );
            })}
          </span>
          <span className="inline md:block">
            {line2.map((w) => {
              const idx = currentIndex++;
              return (
                <ManifestoWord
                  key={`l2-${idx}`}
                  word={w}
                  index={idx}
                  total={total}
                  scrollYProgress={smoothProgress}
                />
              );
            })}
          </span>
          <span className="inline md:block">
            {line3.map((w) => {
              const idx = currentIndex++;
              return (
                <ManifestoWord
                  key={`l3-${idx}`}
                  word={w}
                  index={idx}
                  total={total}
                  scrollYProgress={smoothProgress}
                />
              );
            })}
          </span>
          <span className="inline md:block">
            {line4.map((w) => {
              const idx = currentIndex++;
              return (
                <ManifestoWord
                  key={`l4-${idx}`}
                  word={w}
                  index={idx}
                  total={total}
                  scrollYProgress={smoothProgress}
                />
              );
            })}
          </span>
        </p>
      </div>
    </section>
  );
}

/* ---------- editorial split ---------- */

function Editorial({ onOpenDrop }: { onOpenDrop: () => void }) {
  return (
    <section
      id="editorial"
      className="grid grid-cols-1 gap-8 px-6 py-12 md:grid-cols-12 md:py-20 border-t border-border/60"
    >
      <Reveal className="md:col-span-7">
        <div className="relative w-full aspect-square overflow-hidden rounded-lg border border-border/50 bg-surface">
          <img
            src={editorialTees}
            alt="Four models wearing Yeoubi heavyweight graphic tees and leopard satin scarf"
            className="absolute inset-0 block h-full w-full object-cover object-center transition duration-700 hover:scale-105"
            width={1600}
            height={1600}
            loading="eager"
            decoding="async"
            fetchPriority="low"
          />
        </div>
      </Reveal>
      <Reveal delay={0.15} className="md:col-span-5 md:pt-16 flex flex-col justify-center">
        <p className="label text-accent">(03) — On the build</p>
        <h3 className="text-display mt-4 text-4xl md:text-5xl">
          Heavy cotton. <span className="italic text-accent">No filler.</span>
        </h3>
        <p className="mt-6 text-muted-foreground leading-relaxed text-sm md:text-base">
          Three tees — Signature Tee — Art Galleries, Yeoubi Ringer Tee, Archive Project Tee — cut from 240gsm ring-spun cotton,
          garment-washed, built to be worn. Chapter 01. More dropping through 2026.
        </p>

        <button
          type="button"
          onClick={onOpenDrop}
          className="label mt-8 inline-block border-b border-foreground pb-1 hover:text-accent self-start transition-colors"
        >
          → Get on the drop list
        </button>
      </Reveal>
    </section>
  );
}

/* ---------- page ---------- */

function Index() {
  const [dropOpen, setDropOpen] = useState(false);

  const teePieces = pieces.filter((p) => p.category === "tees").slice(0, 5);
  const scarfPieces = pieces.filter((p) => p.category === "scarves");
  const accessoryPieces = pieces.filter((p) => p.category === "accessories").slice(0, 4);
  const homeCollectionJsonLd = buildCollectionJsonLd({
    name: PAGES_SEO.home.title,
    description: PAGES_SEO.home.description,
    url: "https://yeoubi.in",
    items: pieces,
  });

  return (
    <PageShell navVariant="overlay">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeCollectionJsonLd) }}
      />
      <Preloader />
      <main className="relative overflow-x-clip">
        {/* 1. Exact 1:1 Reference Hero */}
        <Hero />

        {/* 2. Marquee Ticker */}
        <Marquee />

        {/* 3. Horizontal Moving Collection: The Tees (Street Heat) */}
        <HorizontalCollection
          id="tees"
          tag="(01) — Street Heat"
          title="Street Heat Tees."
          description="Heavyweight 240 GSM combed ring-spun cotton. Custom boxy & oversized cuts engineered for everyday wear."
          viewAllLink={{ to: "/tees", text: "View All Tees" }}
          pieces={teePieces}
          hideBottomBorder
        />

        <CampaignInterlude
          id="campaign-tees"
          eyebrow="YEOUBI · ARCHIVE"
          headlineTop="For the"
          headlineAccent="long walk home."
          note="Heavy cotton, cut quiet for every mile back."
          src="/images/campaign-tees/banner-1920.jpg"
          avifSrcSet={CAMPAIGN_TEES_AVIF_SRCSET}
          webpSrcSet={CAMPAIGN_TEES_WEBP_SRCSET}
          srcSet={CAMPAIGN_TEES_JPG_SRCSET}
          sizes="100vw"
          width={2560}
          height={960}
          priority
          alt="Three models wearing Yeoubi heavyweight streetwear tees against concrete wall shadow"
        />

        {/* 4. Horizontal Moving Collection: Satin Scarves */}
        <HorizontalCollection
          id="scarves"
          tag="(02) — Liquid Satin"
          title="Satin Scarves."
          description="Poly-woven silk-finish satin scarves. Wear on head, neck, waist, or bag."
          viewAllLink={{ to: "/scarves", text: "View All Scarves" }}
          pieces={scarfPieces}
        />

        {/* 5. Horizontal Moving Collection: The Accessories */}
        {SHOW_ACCESSORIES && accessoryPieces.length > 0 && (
          <HorizontalCollection
            id="accessories"
            tag="(03) — Drop 03 Hardware"
            title="The Accessories."
            description="Streetwear jewellery & cyber-gothic sculpted metal: ear cuffs, waist chains, waist charms, necklaces & free-size rings."
            viewAllLink={{ to: "/accessories", text: "View All Accessories" }}
            pieces={accessoryPieces}
          />
        )}

        {/* 6. Manifesto (Locked, untouched copy) */}
        <Manifesto />

        {/* 7. Editorial Section */}
        <Editorial onOpenDrop={() => setDropOpen(true)} />

        {/* 9. Countdown at the Very Bottom of Homepage Only */}
        {SHOW_ACCESSORIES && (
          <section id="countdown" className="px-4 sm:px-6 py-12 md:py-16 border-t border-border/60 max-w-6xl mx-auto">
            <DropCountdown />
          </section>
        )}
      </main>

      <NewsletterDialog open={dropOpen} onOpenChange={setDropOpen} />
    </PageShell>
  );
}
