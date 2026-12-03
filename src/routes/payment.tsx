import { createFileRoute, Link } from "@tanstack/react-router";
import { CreditCard, Lock, ShieldCheck, Smartphone } from "lucide-react";

import { PageShell } from "@/components/site/page-shell";
import { PAGES_SEO } from "@/config/seo-content";
import { INSTAGRAM_URL } from "@/config/site";

export const Route = createFileRoute("/payment")({
  head: () => ({
    meta: [
      { title: PAGES_SEO.payment.title },
      { name: "description", content: PAGES_SEO.payment.description },
      { name: "keywords", content: PAGES_SEO.payment.keywords?.join(", ") },
      { property: "og:title", content: PAGES_SEO.payment.title },
      { property: "og:description", content: PAGES_SEO.payment.description },
      { name: "twitter:title", content: PAGES_SEO.payment.title },
      { name: "twitter:description", content: PAGES_SEO.payment.description },
    ],
    links: [{ rel: "canonical", href: "https://yeoubi.in/payment" }],
  }),
  component: PaymentPage,
});

function PaymentPage() {
  return (
    <PageShell>
      <section className="px-6 pb-16 pt-32 md:pb-20 md:pt-40 max-w-5xl mx-auto">
        <p className="label font-mono uppercase tracking-widest text-accent">(12) — Secure Checkout</p>
        <h1 className="text-display mt-4 text-5xl md:text-7xl italic">Payment &amp; security.</h1>
        <p className="mt-6 max-w-lg text-muted-foreground leading-relaxed">
          100% prepaid ordering with instant UPI / card checkout via Razorpay, plus manual Instagram DM verification.
        </p>
      </section>

      <section className="grid grid-cols-1 gap-8 px-6 pb-16 md:grid-cols-2 max-w-5xl mx-auto">
        {/* Method 1: Instant Online Payment */}
        <div className="rounded-xl border border-border/80 bg-surface/40 p-6 space-y-4">
          <div className="flex items-center gap-2 text-accent">
            <Smartphone className="h-5 w-5" />
            <p className="label font-mono uppercase">Instant Online Checkout</p>
          </div>
          <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground font-mono leading-relaxed">
            <li>— <strong className="text-foreground">UPI:</strong> Google Pay, PhonePe, Paytm, BHIM, CRED UPI.</li>
            <li>— <strong className="text-foreground">Cards:</strong> Visa, MasterCard, RuPay, American Express.</li>
            <li>— <strong className="text-foreground">Netbanking:</strong> 50+ major Indian banks supported.</li>
            <li>— Instant automated confirmation with generated Order ID (YB-2026-XXXX).</li>
          </ul>
        </div>

        {/* Method 2: Instagram DM Checkout */}
        <div className="rounded-xl border border-border/80 bg-surface/40 p-6 space-y-4">
          <div className="flex items-center gap-2 text-accent">
            <CreditCard className="h-5 w-5" />
            <p className="label font-mono uppercase">Direct Instagram DM</p>
          </div>
          <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground font-mono leading-relaxed">
            <li>— Add items to Bag and tap &quot;Order via Instagram DM&quot;.</li>
            <li>— Pre-formatted message copies directly to clipboard.</li>
            <li>— We share studio UPI QR code directly inside the chat.</li>
            <li>— Perfect for international orders or custom fitting requests.</li>
          </ul>
        </div>
      </section>

      {/* Security & Verification Guarantee */}
      <section className="px-6 pb-24 md:pb-32 max-w-5xl mx-auto">
        <div className="rounded-xl border border-border bg-surface/70 p-6 md:p-8 space-y-6">
          <div className="flex items-center gap-2 text-accent">
            <Lock className="h-5 w-5" />
            <h3 className="text-display text-2xl italic">Payment Trust &amp; Fair Trading</h3>
          </div>
          <ul className="space-y-3 text-xs sm:text-sm leading-relaxed text-muted-foreground font-mono">
            <li>
              — Official communications occur only via our verified handle{" "}
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="underline text-foreground"
              >
                @yeoubi.inc
              </a>
              .
            </li>
            <li>— We never request OTPs, banking PINs, or remote screen sharing.</li>
            <li>— No COD: All orders are prepaid to maintain small-batch production and prevent garment waste.</li>
            <li>
              — Every order is insured against shipping damage with video proof — see{" "}
              <Link to="/shipping-returns" className="underline text-accent hover:text-foreground">
                Shipping &amp; Returns
              </Link>
              .
            </li>
          </ul>
        </div>
      </section>
    </PageShell>
  );
}
