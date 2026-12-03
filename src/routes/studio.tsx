import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Camera, Instagram, Mail } from "lucide-react";

import studioBg from "@/assets/studio-bg.jpg";
import { PageShell } from "@/components/site/page-shell";
import { Reveal } from "@/components/site/motion-bits";
import { PAGES_SEO } from "@/config/seo-content";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, STUDIO_EMAIL } from "@/config/site";

export const Route = createFileRoute("/studio")({
  head: () => ({
    meta: [
      { title: PAGES_SEO.studio.title },
      { name: "description", content: PAGES_SEO.studio.description },
      { name: "keywords", content: PAGES_SEO.studio.keywords?.join(", ") },
      { property: "og:title", content: PAGES_SEO.studio.title },
      { property: "og:description", content: PAGES_SEO.studio.description },
      { name: "twitter:title", content: PAGES_SEO.studio.title },
      { name: "twitter:description", content: PAGES_SEO.studio.description },
    ],
    links: [{ rel: "canonical", href: "https://yeoubi.in/studio" }],
  }),
  component: StudioPage,
});

function StudioPage() {
  const submitMediaUrl = `${INSTAGRAM_URL}?text=${encodeURIComponent(
    "Hi Yeoubi! Sharing a photo / video for Studio."
  )}`;

  const collabUrl = `${INSTAGRAM_URL}?text=${encodeURIComponent(
    "Hi Yeoubi! Reaching out about a creative collaboration."
  )}`;

  return (
    <PageShell>
      {/* Clean Hero Intro */}
      <section className="relative min-h-[72vh] w-full overflow-hidden bg-background pt-24 md:pt-28 border-b border-border/60">
        <div className="absolute inset-0 z-0">
          <img
            src={studioBg}
            alt="Yeoubi Studio"
            className="h-full w-full object-cover object-center opacity-30 mix-blend-luminosity filter contrast-110 brightness-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/40" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/45 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto flex min-h-[58vh] max-w-6xl flex-col justify-between px-6 py-10 md:px-10 md:py-14">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-block border-b border-muted-foreground/40 pb-1">
              <span className="font-mono text-xs tracking-[0.28em] uppercase text-accent">
                S T U D I O
              </span>
            </div>
          </motion.div>

          <div className="my-auto max-w-4xl py-10">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.15 }}
              className="text-display text-5xl leading-[0.94] tracking-tight text-foreground sm:text-7xl md:text-8xl"
            >
              Our creative side. <br />
              <span className="italic text-accent">Shot, worn &amp; shared.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base"
            >
              This space is reserved for our creative collaborations, campaign photos and videos,
              and real fits sent in by customers.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Honest Empty / Open Archive Canvas */}
      <section className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">
        <Reveal>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {/* Collaborations & Visual Work Slot */}
            <div className="flex min-h-[260px] flex-col justify-between rounded-xl border border-dashed border-border/70 bg-background p-8">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                  (01) — Collaborations, Photos &amp; Videos
                </p>
                <h2 className="text-display mt-3 text-3xl">Nothing posted yet.</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Shoots, reels, and creative collaborations will live here as we make and share
                  them.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={collabUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-foreground transition hover:border-foreground hover:text-accent"
                >
                  <Instagram className="h-3.5 w-3.5" />
                  Collab via @{INSTAGRAM_HANDLE}
                </a>
                <a
                  href={`mailto:${STUDIO_EMAIL}`}
                  className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground transition hover:text-foreground"
                >
                  <Mail className="h-3.5 w-3.5" />
                  {STUDIO_EMAIL}
                </a>
              </div>
            </div>

            {/* Customer Submissions Slot */}
            <div className="flex min-h-[260px] flex-col justify-between rounded-xl border border-dashed border-border/70 bg-background p-8">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                  (02) — Sent by Customers
                </p>
                <h2 className="text-display mt-3 text-3xl">Archive open.</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Photos and videos sent in by people wearing Yeoubi will be added here directly.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={submitMediaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-background transition hover:bg-accent"
                >
                  <Camera className="h-3.5 w-3.5" />
                  Send Photos / Videos
                </a>
                <Link
                  to="/shop"
                  className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground transition hover:text-foreground"
                >
                  Browse Collection →
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </PageShell>
  );
}
