import { useState, useEffect, type FormEvent } from "react";
import { toast } from "sonner";
import { Clock, Send, Sparkles } from "lucide-react";
import { DROP_03_CONFIG } from "@/config/drop";
import { CHRISTMAS_MODE } from "@/config/site";
import { subscribeToDropList } from "@/lib/firebase";

export function DropCountdown() {
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
    isPast: boolean;
  }>({ days: 0, hours: 0, minutes: 0, seconds: 0, isPast: false });

  const [contact, setContact] = useState("");
  const [contactType, setContactType] = useState<"email" | "whatsapp">("email");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    function calculate() {
      const target = new Date(DROP_03_CONFIG.launchDate).getTime();
      const now = new Date().getTime();
      const difference = target - now;

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds, isPast: false });
    }

    calculate();
    const interval = setInterval(calculate, 1000);
    return () => clearInterval(interval);
  }, []);

  async function handleSubscribe(e: FormEvent) {
    e.preventDefault();
    if (!contact.trim()) return;

    if (contactType === "email" && !contact.includes("@")) {
      toast.error("Please enter a valid email address.");
      return;
    }

    if (contactType === "whatsapp" && contact.replace(/\D/g, "").length < 10) {
      toast.error("Please enter a valid 10-digit phone number for WhatsApp.");
      return;
    }

    setSubmitting(true);
    try {
      await subscribeToDropList(`${contactType.toUpperCase()}: ${contact.trim()}`);
      toast.success("You are on the Drop 03 VIP list.", {
        description: "We will message you the private early-access link 30 minutes before drop.",
      });
      setContact("");
    } catch {
      toast.error("Could not save to waitlist. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className={`relative overflow-hidden rounded-xl border bg-gradient-to-b from-surface/80 to-surface/30 p-6 md:p-8 backdrop-blur-md ${
        CHRISTMAS_MODE
          ? "border-white/20 shadow-[0_0_40px_-15px_rgba(220,235,250,0.2)]"
          : "border-border/70"
      }`}
    >
      {CHRISTMAS_MODE && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent"
        />
      )}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="flex h-2 w-2 rounded-full bg-accent animate-ping" />
            <span className="font-mono text-xs uppercase tracking-widest text-accent font-semibold">
              {DROP_03_CONFIG.shortName} VIP Waitlist
            </span>
            <span className="label font-mono text-[9px] px-2 py-0.5 rounded bg-background border border-border/60 text-muted-foreground">
              {timeLeft.isPast ? "DROP IS LIVE" : "CHRISTMAS 2026"}
            </span>
          </div>
          <h3 className="text-display text-2xl md:text-3xl italic text-foreground">
            {DROP_03_CONFIG.name}
          </h3>
          <p className="mt-1 text-xs md:text-sm text-muted-foreground max-w-lg leading-relaxed">
            {DROP_03_CONFIG.tagline} Ear cuffs, waist chains, talismans &amp; liquid metal rings.
          </p>
        </div>

        {/* Live Countdown Clock */}
        {!timeLeft.isPast ? (
          <div className="flex items-center gap-1.5 sm:gap-3 self-start md:self-auto max-w-full">
            <div className="flex flex-col items-center justify-center h-14 w-12 sm:h-16 sm:w-14 rounded-lg bg-black/60 border border-border/80 shrink-0">
              <span className="font-mono text-lg sm:text-xl font-bold text-foreground">
                {String(timeLeft.days).padStart(2, "0")}
              </span>
              <span className="font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
                Days
              </span>
            </div>
            <span className="font-mono text-base sm:text-lg text-muted-foreground">:</span>
            <div className="flex flex-col items-center justify-center h-14 w-12 sm:h-16 sm:w-14 rounded-lg bg-black/60 border border-border/80 shrink-0">
              <span className="font-mono text-lg sm:text-xl font-bold text-foreground">
                {String(timeLeft.hours).padStart(2, "0")}
              </span>
              <span className="font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
                Hrs
              </span>
            </div>
            <span className="font-mono text-base sm:text-lg text-muted-foreground">:</span>
            <div className="flex flex-col items-center justify-center h-14 w-12 sm:h-16 sm:w-14 rounded-lg bg-black/60 border border-border/80 shrink-0">
              <span className="font-mono text-lg sm:text-xl font-bold text-foreground">
                {String(timeLeft.minutes).padStart(2, "0")}
              </span>
              <span className="font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
                Min
              </span>
            </div>
            <span className="font-mono text-base sm:text-lg text-muted-foreground">:</span>
            <div className="flex flex-col items-center justify-center h-14 w-12 sm:h-16 sm:w-14 rounded-lg bg-black/60 border border-border/80 shrink-0">
              <span className="font-mono text-lg sm:text-xl font-bold text-accent">
                {String(timeLeft.seconds).padStart(2, "0")}
              </span>
              <span className="font-mono text-[9px] uppercase tracking-wider text-accent">
                Sec
              </span>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-xs uppercase tracking-wider">
            <Sparkles className="h-4 w-4" />
            <span>Drop 03 Is Now Live</span>
          </div>
        )}
      </div>

      {/* Dual Email & WhatsApp Waitlist Signup */}
      <form onSubmit={handleSubscribe} className="mt-6 pt-6 border-t border-border/50">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="flex rounded-md border border-border bg-background/80 p-0.5 shrink-0 self-start">
            <button
              type="button"
              onClick={() => setContactType("email")}
              className={`px-3 py-1 text-xs font-mono rounded transition ${
                contactType === "email"
                  ? "bg-foreground text-background font-semibold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Email
            </button>
            <button
              type="button"
              onClick={() => setContactType("whatsapp")}
              className={`px-3 py-1 text-xs font-mono rounded transition ${
                contactType === "whatsapp"
                  ? "bg-foreground text-background font-semibold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              WhatsApp
            </button>
          </div>

          <div className="relative flex-1">
            <input
              type={contactType === "email" ? "email" : "tel"}
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder={
                contactType === "email"
                  ? "Enter your email for early access..."
                  : "Enter WhatsApp number with country code..."
              }
              className="w-full rounded-md border border-border bg-background/90 px-4 py-2.5 md:py-2 text-base md:text-xs font-mono text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-1 focus:ring-accent"
              required
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="flex items-center justify-center gap-2 rounded-md bg-foreground px-5 py-2 text-xs font-mono font-semibold uppercase tracking-wider text-background hover:bg-accent transition disabled:opacity-50"
          >
            <Send className="h-3.5 w-3.5" />
            <span>{submitting ? "Joining..." : "Join Waitlist"}</span>
          </button>
        </div>
        <p className="mt-2 text-[10px] font-mono text-muted-foreground/70">
          No spam. Early drop link sent 30 minutes prior to public release.
        </p>
      </form>
    </div>
  );
}
