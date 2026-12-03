import { createFileRoute, Link } from "@tanstack/react-router";

import { Reveal } from "@/components/site/motion-bits";
import { PageShell } from "@/components/site/page-shell";
import { PAGES_SEO } from "@/config/seo-content";
import { INSTAGRAM_URL } from "@/config/site";

export const Route = createFileRoute("/order-process")({
  head: () => ({
    meta: [
      { title: PAGES_SEO.orderProcess.title },
      { name: "description", content: PAGES_SEO.orderProcess.description },
      { name: "keywords", content: PAGES_SEO.orderProcess.keywords?.join(", ") },
      { property: "og:title", content: PAGES_SEO.orderProcess.title },
      { property: "og:description", content: PAGES_SEO.orderProcess.description },
      { name: "twitter:title", content: PAGES_SEO.orderProcess.title },
      { name: "twitter:description", content: PAGES_SEO.orderProcess.description },
    ],
    links: [{ rel: "canonical", href: "https://yeoubi.in/order-process" }],
  }),
  component: OrderProcessPage,
});

const steps = [
  {
    n: "01",
    title: "Select your piece & variant",
    body: "Browse through Drop 01 & Drop 02 garments or Drop 03 hardware accessories. Check measurements using our Fit Guide and add pieces to your bag.",
  },
  {
    n: "02",
    title: "Prepaid checkout (Instant UPI or Instagram DM)",
    body: "Pay directly online with UPI (GPay, PhonePe, Paytm, CRED), Debit/Credit Cards, or Netbanking via Razorpay. Alternatively, choose 'Order via Instagram DM' to confirm stock manually with our studio team.",
  },
  {
    n: "03",
    title: "Order verification & ID generated",
    body: "Your order is assigned a unique tracking number (e.g. YB-2026-XXXX). All orders are 100% prepaid — no cash on delivery is accepted.",
  },
  {
    n: "04",
    title: "Studio inspection & dispatch",
    body: "Every tee, scarf, and metal hardware piece is hand-checked for defects and packed in our studio in Kerala within 7 days of payment.",
  },
  {
    n: "05",
    title: "Doorstep delivery & defect protection",
    body: "Delivery arrives within 1 week of courier dispatch. Record a continuous unboxing video when opening your package to qualify for our free defect replacement guarantee.",
  },
];

function OrderProcessPage() {
  return (
    <PageShell>
      <section className="px-6 pb-16 pt-32 md:pb-20 md:pt-40 max-w-5xl mx-auto">
        <p className="label font-mono uppercase tracking-widest text-accent">(08) — Fulfillment Protocol</p>
        <h1 className="text-display mt-4 text-5xl md:text-7xl italic">How ordering works.</h1>
        <p className="mt-6 max-w-lg text-muted-foreground leading-relaxed">
          From the moment you checkout online or DM us to the moment your package reaches your hands.
        </p>
      </section>

      <section className="px-6 pb-24 md:pb-32 max-w-5xl mx-auto">
        <div className="space-y-0 divide-y divide-border border-y border-border">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.05}>
              <div className="grid grid-cols-[2.5rem_1fr] gap-3 py-6 md:grid-cols-[6rem_1fr] md:gap-6 md:py-10">
                <p className="text-display text-2xl italic text-accent md:text-5xl">
                  {s.n}
                </p>
                <div>
                  <h2 className="text-display text-2xl md:text-3xl">{s.title}</h2>
                  <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground text-sm font-mono">
                    {s.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 font-mono text-xs">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            className="label border-b border-foreground pb-1 hover:text-accent"
          >
            → DM us on Instagram
          </a>
          <Link to="/payment" className="label border-b border-foreground pb-1 hover:text-accent">
            → Payment methods &amp; security
          </Link>
          <Link
            to="/shipping-returns"
            className="label border-b border-foreground pb-1 hover:text-accent"
          >
            → Shipping &amp; Returns
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
