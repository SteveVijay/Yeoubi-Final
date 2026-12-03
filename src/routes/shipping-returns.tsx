import { createFileRoute, Link } from "@tanstack/react-router";

import { PageShell } from "@/components/site/page-shell";
import { PAGES_SEO } from "@/config/seo-content";
import { INSTAGRAM_URL, CONTACT_EMAIL } from "@/config/site";

export const Route = createFileRoute("/shipping-returns")({
  head: () => ({
    meta: [
      { title: PAGES_SEO.shippingReturns.title },
      { name: "description", content: PAGES_SEO.shippingReturns.description },
      { name: "keywords", content: PAGES_SEO.shippingReturns.keywords?.join(", ") },
      { property: "og:title", content: PAGES_SEO.shippingReturns.title },
      { property: "og:description", content: PAGES_SEO.shippingReturns.description },
      { name: "twitter:title", content: PAGES_SEO.shippingReturns.title },
      { name: "twitter:description", content: PAGES_SEO.shippingReturns.description },
    ],
    links: [{ rel: "canonical", href: "https://yeoubi.in/shipping-returns" }],
  }),
  component: ShippingReturnsPage,
});

function ShippingReturnsPage() {
  return (
    <PageShell>
      <section className="px-6 pb-16 pt-32 md:pb-20 md:pt-40 max-w-6xl mx-auto">
        <p className="label font-mono uppercase tracking-widest text-accent">(01) — Store Policies</p>
        <h1 className="text-display mt-4 text-5xl md:text-7xl italic">Shipping &amp; returns.</h1>
        <p className="mt-6 max-w-lg text-muted-foreground leading-relaxed">
          Transparent, fair terms for our garments and cyber-gothic metal hardware.
        </p>
      </section>

      <section className="grid grid-cols-1 gap-12 px-6 pb-24 md:grid-cols-3 md:pb-32 max-w-6xl mx-auto">
        {/* Shipping Column */}
        <div className="rounded-xl border border-border/70 bg-surface/40 p-6 space-y-4">
          <p className="label text-accent font-mono uppercase">Shipping &amp; Dispatch</p>
          <ul className="space-y-2.5 text-xs sm:text-sm leading-relaxed text-muted-foreground font-mono">
            <li>— Ships within India and internationally.</li>
            <li>— Free standard shipping across India on all prepaid orders.</li>
            <li>— <strong className="text-foreground">Dispatch Window:</strong> Hand-inspected and dispatched from our Kerala studio within 1 week of payment.</li>
            <li>— <strong className="text-foreground">Delivery Window:</strong> Arrives within 1 week after courier dispatch.</li>
            <li>— Tracking number sent directly to your phone &amp; email upon courier handover.</li>
          </ul>
        </div>

        {/* Payment Column */}
        <div className="rounded-xl border border-border/70 bg-surface/40 p-6 space-y-4">
          <p className="label text-accent font-mono uppercase">Payment &amp; Prepaid Policy</p>
          <ul className="space-y-2.5 text-xs sm:text-sm leading-relaxed text-muted-foreground font-mono">
            <li>— <strong className="text-foreground">100% Prepaid only:</strong> We strictly do NOT offer Cash on Delivery (COD).</li>
            <li>— We accept UPI (GPay, PhonePe, Paytm), Debit/Credit Cards, and Netbanking via Razorpay.</li>
            <li>— You can also choose secondary manual checkout via Instagram DM.</li>
            <li>— Your order is instantly queued into production once payment clears.</li>
            <li>
              — Learn more on our{" "}
              <Link to="/payment" className="underline text-accent hover:text-foreground">
                payment &amp; security guide
              </Link>
              .
            </li>
          </ul>
        </div>

        {/* Returns & Hygiene Policy Column */}
        <div className="rounded-xl border border-border/70 bg-surface/40 p-6 space-y-4">
          <p className="label text-accent font-mono uppercase">Returns, Exchanges &amp; Hygiene</p>
          <ul className="space-y-2.5 text-xs sm:text-sm leading-relaxed text-muted-foreground font-mono">
            <li>— Defective or incorrect items are replaced at zero cost.</li>
            <li>
              — <strong className="text-foreground">Unboxing Video Required:</strong> You must record a continuous unboxing video upon opening the courier package to be eligible for defect replacement.
            </li>
            <li>— Apparel size exchanges accepted within 7 days of delivery (unworn, unwashed, original tags attached).</li>
            <li>
              — <strong className="text-amber-400">Hygiene Policy for Accessories:</strong> For sanitary and personal hygiene reasons, ear cuffs &amp; rings are strictly non-returnable and non-exchangeable unless received defective with video proof.
            </li>
            <li>— No change-of-mind refunds.</li>
            <li>
              — For support, reach out to{" "}
              <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="underline hover:text-foreground">
                @yeoubi.inc
              </a>{" "}
              or email{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="underline hover:text-foreground">
                {CONTACT_EMAIL}
              </a>
              .
            </li>
          </ul>
        </div>
      </section>
    </PageShell>
  );
}
