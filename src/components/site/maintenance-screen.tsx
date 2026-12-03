import { useEffect, useState } from "react";
import { ArrowUpRight, Instagram, Mail } from "lucide-react";

import yeoubiWordmark from "@/assets/yeoubi-wordmark.png";
import { DROP_03_CONFIG } from "@/config/drop";
import { COPYRIGHT_YEAR, INSTAGRAM_HANDLE, INSTAGRAM_URL, STUDIO_EMAIL } from "@/config/site";

function computeTimeLeft() {
  const target = new Date(DROP_03_CONFIG.launchDate).getTime();
  const diff = target - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((diff % (1000 * 60)) / 1000),
    isPast: false,
  };
}

/**
 * Full-site pre-launch maintenance gate displayed across all routes while MAINTENANCE_MODE is true.
 * Directs customers to order via Instagram DM (@yeoubi.inc) until the official Drop 03 web launch.
 */
export function MaintenanceScreen() {
  const [timeLeft, setTimeLeft] = useState(computeTimeLeft);

  useEffect(() => {
    const id = setInterval(() => {
      setTimeLeft(computeTimeLeft());
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const dmOrderUrl = `${INSTAGRAM_URL}?text=${encodeURIComponent(
    "Hi Yeoubi! Ordering via Instagram DM during the website maintenance break."
  )}`;

  return (
    <main className="grain relative flex min-h-[100dvh] w-full flex-col justify-between overflow-x-clip bg-background px-5 pt-[max(1.75rem,env(safe-area-inset-top))] pb-[max(1.75rem,env(safe-area-inset-bottom))] sm:px-8 md:px-12">
      {/* Subtle radial spotlight backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(circle at 50% 35%, rgba(216, 122, 113, 0.08) 0%, rgba(255, 255, 255, 0.02) 32%, transparent 68%)",
        }}
      />

      {/* Top Wordmark + Status */}
      <header className="relative z-10 mx-auto flex w-full max-w-4xl items-center justify-between gap-4">
        <div className="mix-blend-difference">
          <img
            src={yeoubiWordmark}
            alt="YEOUBI"
            width={1200}
            height={531}
            loading="eager"
            decoding="sync"
            className="h-8 w-auto select-none object-contain sm:h-10"
          />
        </div>
        <div className="flex items-center gap-2 rounded-full border border-border/70 bg-surface/60 px-3 py-1 backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse shrink-0" />
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-foreground/90 whitespace-nowrap">
            Maintenance Break
          </span>
        </div>
      </header>

      {/* Center Message & Direct Instagram Ordering CTA */}
      <section className="relative z-10 mx-auto my-auto flex w-full max-w-2xl flex-col items-center py-12 text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
          Pre-Launch · {DROP_03_CONFIG.shortName}
        </p>

        <h1 className="text-display mt-4 text-5xl leading-[0.95] tracking-tight text-foreground sm:text-7xl">
          On a short <br />
          <span className="italic text-accent">maintenance break.</span>
        </h1>

        <p className="mt-6 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
          The website is temporarily offline ahead of our official{" "}
          <span className="text-foreground font-medium">Drop 03</span> web launch. Until launch day,
          all orders &amp; inquiries are being taken directly through our Instagram.
        </p>

        {/* Compact Launch Countdown */}
        {!timeLeft.isPast && (
          <div className="mt-8 flex items-center justify-center gap-1.5 sm:gap-3">
            {[
              { label: "Days", value: timeLeft.days, accent: false },
              { label: "Hrs", value: timeLeft.hours, accent: false },
              { label: "Min", value: timeLeft.minutes, accent: false },
              { label: "Sec", value: timeLeft.seconds, accent: true },
            ].map((item, idx) => (
              <div key={item.label} className="flex items-center gap-1.5 sm:gap-3">
                <div className="flex h-14 w-13 sm:h-16 sm:w-15 flex-col items-center justify-center rounded-lg border border-border/80 bg-surface/60">
                  <span
                    className={`font-mono text-lg sm:text-xl font-bold ${
                      item.accent ? "text-accent" : "text-foreground"
                    }`}
                  >
                    {String(item.value).padStart(2, "0")}
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
                    {item.label}
                  </span>
                </div>
                {idx < 3 && <span className="font-mono text-base text-muted-foreground">:</span>}
              </div>
            ))}
          </div>
        )}

        {/* Primary Instagram DM Order CTA */}
        <div className="mt-9 flex w-full max-w-xl flex-col gap-3 sm:flex-row sm:justify-center">
          <a
            href={dmOrderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-foreground px-7 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-background transition hover:bg-accent whitespace-nowrap shrink-0"
          >
            <Instagram className="h-4 w-4 shrink-0" />
            <span>Order via Instagram DM</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
          </a>

          <a
            href={`https://instagram.com/${INSTAGRAM_HANDLE}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border/80 bg-surface/50 px-6 font-mono text-xs uppercase tracking-[0.14em] text-foreground transition hover:border-foreground whitespace-nowrap shrink-0"
          >
            <span>@{INSTAGRAM_HANDLE}</span>
          </a>
        </div>

        <p className="mt-5 font-mono text-[11px] text-muted-foreground">
          Need help? Reach us anytime via DM or{" "}
          <a
            href={`mailto:${STUDIO_EMAIL}`}
            className="text-foreground underline underline-offset-4 hover:text-accent"
          >
            {STUDIO_EMAIL}
          </a>
        </p>
      </section>

      {/* Minimal Bottom Footer */}
      <footer className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center justify-between gap-2 border-t border-border/50 pt-5 text-center sm:flex-row sm:text-left">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
          © {COPYRIGHT_YEAR} YEOUBI — ALL QUIET RESERVED.
        </p>
        <a
          href={`mailto:${STUDIO_EMAIL}`}
          className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground transition hover:text-foreground"
        >
          <Mail className="h-3 w-3" />
          <span>{STUDIO_EMAIL}</span>
        </a>
      </footer>
    </main>
  );
}
