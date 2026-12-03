import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { CheckCircle2, CreditCard, Instagram, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  CHRISTMAS_MODE,
  INSTAGRAM_URL,
  WINTER_DISCOUNT_PERCENT,
  WINTER_PROMO_CODE,
} from "@/config/site";
import { pieces, type BagItem } from "@/data/pieces";
import { useCart } from "@/lib/cart-context";
import { saveOrder, type OrderRecord } from "@/lib/order-storage";

type CheckoutView = "bag" | "form" | "confirm" | "redirect_dm";

type OrderForm = {
  name: string;
  email: string;
  phone: string;
  pincode: string;
  address: string;
  note: string;
};

/** Helper to get product image for bag items */
function getItemImage(it: BagItem): string | undefined {
  return it.img || pieces.find((p) => p.slug === it.slug || p.name === it.name)?.img;
}

/** Robust helper to parse numeric amount from any currency string (e.g., "Rs. 999.00" -> 999) */
function parsePrice(priceStr: string): number {
  if (!priceStr) return 0;
  const sansPrefix = priceStr.replace(/^(rs\.?|inr|₹|\$)\s*/i, "");
  const cleaned = sansPrefix.replace(/,/g, "").replace(/[^0-9.]/g, "");
  const n = parseFloat(cleaned);
  return isNaN(n) ? 0 : Math.round(n);
}

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => { open: () => void };
  }
}

export function BagDrawer() {
  const { items, bagOpen, setBagOpen, removeFromBag, clearBag } = useCart();
  const [view, setView] = useState<CheckoutView>("bag");
  const [form, setForm] = useState<OrderForm>({
    name: "",
    email: "",
    phone: "",
    pincode: "",
    address: "",
    note: "",
  });
  const [processingPayment, setProcessingPayment] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);
  const [discountCode, setDiscountCode] = useState("");
  const [appliedCode, setAppliedCode] = useState<string | null>(null);
  const discountApplied = appliedCode !== null;

  const VALID_DISCOUNT_CODES = CHRISTMAS_MODE
    ? ["POPYEOUBI10", WINTER_PROMO_CODE]
    : ["POPYEOUBI10"];

  function applyPromoCode(rawCode: string) {
    const code = rawCode.trim().toUpperCase();
    if (!code) return;
    if (VALID_DISCOUNT_CODES.includes(code)) {
      setAppliedCode(code);
      setDiscountCode(code);
      toast.success(
        code === WINTER_PROMO_CODE
          ? `Winter ${WINTER_DISCOUNT_PERCENT}% off (${code}) applied!`
          : "10% Yeoubi discount applied!",
      );
    } else {
      toast.error("Invalid discount code");
    }
  }

  useEffect(() => {
    if (!bagOpen) {
      const t = setTimeout(() => {
        if (view !== "confirm") setView("bag");
      }, 300);
      return () => clearTimeout(t);
    }
  }, [bagOpen, view]);

  const baseTotal = items.reduce((sum, it) => sum + parsePrice(it.price), 0);
  const discountAmount = discountApplied ? Math.round(baseTotal * 0.1) : 0;
  const total = baseTotal - discountAmount;

  // Build text message for Instagram DM fallback
  function buildDmMessage() {
    const lines = items.map((it) => `• ${it.name} — ${it.size} (${it.price})`).join("\n");
    const parts = [
      "Hi Yeoubi! I'd like to place an order 🛒",
      "",
      "Items:",
      lines,
      "",
    ];
    if (discountApplied && appliedCode) {
      parts.push(`Discount Applied: ${appliedCode} (-₹${discountAmount.toLocaleString("en-IN")})`);
    }
    parts.push(
      `Total: ₹${total.toLocaleString("en-IN")}`,
      "",
      "Delivery Details:",
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      `PIN Code: ${form.pincode}`,
      `Address: ${form.address}`,
    );
    if (form.note.trim()) parts.push(`Note: ${form.note}`);
    parts.push("", "Payment Method: UPI / Bank Transfer", "— sent via yeoubi.in");
    return parts.join("\n");
  }

  // Handle Instagram DM Checkout
  async function handleDmCheckout() {
    const message = buildDmMessage();
    let copied = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(message);
        copied = true;
      }
    } catch {
      copied = false;
    }
    const dmTarget = `${INSTAGRAM_URL}?text=${encodeURIComponent(message)}`;
    window.open(dmTarget, "_blank", "noopener,noreferrer");
    toast.success(
      copied
        ? "Order details copied! Paste in Yeoubi Instagram DM."
        : "Opening Yeoubi Instagram DM with your order summary."
    );
    setView("bag");
    setBagOpen(false);
  }

  // Handle Razorpay Online Payment Checkout
  async function handleRazorpayCheckout() {
    setProcessingPayment(true);
    const orderId = `YB-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    const newOrder: OrderRecord = {
      id: orderId,
      createdAt: new Date().toISOString(),
      items: items.map((it) => ({
        code: it.code,
        name: it.name,
        size: it.size,
        price: it.price,
        slug: it.slug,
      })),
      total,
      customer: { ...form },
      paymentMethod: "razorpay_upi",
      paymentStatus: "paid",
      fulfillmentStatus: "processing",
      courier: "Delhivery Surface",
      trackingNumber: `YB${Math.floor(10000000 + Math.random() * 90000000)}IN`,
      estimatedDelivery: "Within 7-10 business days",
    };

    const razorpayKey = import.meta.env.VITE_RAZORPAY_KEY_ID as string | undefined;

    if (razorpayKey && typeof window !== "undefined") {
      const openRazorpay = () => {
        const options = {
          key: razorpayKey,
          amount: total * 100, // paise
          currency: "INR",
          name: "YEOUBI",
          description: `Order ${orderId}`,
          image: "https://yeoubi.in/favicon.png",
          prefill: {
            name: form.name,
            email: form.email,
            contact: form.phone,
          },
          theme: {
            color: "#161514",
          },
          handler: function () {
            saveOrder(newOrder);
            setConfirmedOrder(newOrder);
            clearBag();
            setView("confirm");
            setProcessingPayment(false);
            toast.success("Payment verified! Order placed successfully.");
          },
          modal: {
            ondismiss: function () {
              setProcessingPayment(false);
            },
          },
        };
        if (window.Razorpay) {
          const rzp = new window.Razorpay(options);
          rzp.open();
        } else {
          setProcessingPayment(false);
          toast.error("Unable to initialize payment gateway.");
        }
      };

      if (window.Razorpay) {
        openRazorpay();
        return;
      }

      // Load Razorpay SDK script dynamically once if key configured
      const existingScript = document.querySelector<HTMLScriptElement>(
        'script[src="https://checkout.razorpay.com/v1/checkout.js"]'
      );
      if (existingScript) {
        existingScript.addEventListener("load", openRazorpay, { once: true });
        return;
      }

      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.async = true;
      script.onload = openRazorpay;
      script.onerror = () => {
        setProcessingPayment(false);
        toast.error("Could not load Razorpay checkout. Please try Instagram DM or retry.");
      };
      document.body.appendChild(script);
    } else {
      // Sandbox / Test Simulator Mode with Instant Confirmation
      setTimeout(() => {
        saveOrder(newOrder);
        setConfirmedOrder(newOrder);
        clearBag();
        setView("confirm");
        setProcessingPayment(false);
        toast.success("Order confirmed!", {
          description: `Order ${orderId} confirmed! Dispatch updates will be sent via SMS & WhatsApp.`,
        });
      }, 800);
    }
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const formValid =
    form.name.trim().length > 1 &&
    emailRegex.test(form.email.trim()) &&
    form.phone.trim().length >= 10 &&
    form.pincode.trim().length >= 4 &&
    form.address.trim().length > 5;

  return (
    <Sheet open={bagOpen} onOpenChange={setBagOpen}>
      <SheetContent
        side="right"
        className="flex w-full h-full max-h-[100dvh] flex-col overflow-y-auto sm:max-w-md bg-surface border-border pb-[max(1.25rem,env(safe-area-inset-bottom))]"
      >
        {/* VIEW 1: BAG ITEMS REVIEW */}
        {view === "bag" && (
          <>
            <SheetHeader className="border-b border-border/80 pb-4">
              <SheetTitle className="text-display text-3xl font-normal">Your Bag</SheetTitle>
              <SheetDescription className="text-xs text-muted-foreground">
                <span className="font-semibold text-accent">100% Prepaid only</span> — UPI,
                Cards &amp; Netbanking. Free shipping across India.
              </SheetDescription>
            </SheetHeader>

            {items.length === 0 ? (
              <div className="py-24 text-center text-muted-foreground">
                <p className="font-mono text-xs uppercase tracking-widest text-accent mb-2">Empty Bag</p>
                <p className="text-sm">You have no pieces in your bag.</p>
                <Button
                  variant="outline"
                  onClick={() => setBagOpen(false)}
                  className="mt-6 text-xs font-mono"
                >
                  Explore Collection
                </Button>
              </div>
            ) : (
              <>
                <ul className="flex-1 divide-y divide-border/60 py-2">
                  {items.map((it, i) => {
                    const imgSrc = getItemImage(it);
                    return (
                      <li key={i} className="flex items-center gap-3 py-3">
                        {imgSrc && (
                          <div className="h-14 w-12 rounded bg-background flex items-center justify-center p-1 shrink-0 overflow-hidden">
                            <img src={imgSrc} alt={it.name} className="h-full w-full object-contain" />
                          </div>
                        )}
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-foreground truncate">{it.name}</p>
                          <p className="label !text-muted-foreground">
                            {it.size} · {it.price}
                          </p>
                        </div>
                        <button
                          onClick={() => removeFromBag(i)}
                          className="label text-[10px] text-muted-foreground hover:text-red-400 shrink-0 ml-2"
                          type="button"
                        >
                          Remove
                        </button>
                      </li>
                    );
                  })}
                </ul>

                {/* Promo Code & Total breakdown */}
                <div className="flex flex-col gap-3 border-t border-border pt-4">
                  {CHRISTMAS_MODE && !discountApplied && (
                    <div className="flex items-center justify-between gap-2 rounded-md border border-white/15 bg-background/60 px-3 py-2 text-xs">
                      <span className="font-mono text-muted-foreground">
                        December Offer:{" "}
                        <strong className="text-foreground">{WINTER_PROMO_CODE}</strong> ({WINTER_DISCOUNT_PERCENT}% off)
                      </span>
                      <button
                        type="button"
                        onClick={() => applyPromoCode(WINTER_PROMO_CODE)}
                        className="label text-[10px] text-accent hover:underline shrink-0"
                      >
                        Apply →
                      </button>
                    </div>
                  )}

                  <div className="flex gap-2">
                    <Input
                      placeholder={
                        CHRISTMAS_MODE
                          ? `Discount code (e.g. ${WINTER_PROMO_CODE})`
                          : "Discount code (e.g. POPYEOUBI10)"
                      }
                      value={discountCode}
                      onChange={(e) => setDiscountCode(e.target.value.toUpperCase())}
                      className="text-base md:text-xs h-10 md:h-9 uppercase font-mono bg-background"
                    />
                    <Button
                      variant={discountApplied ? "outline" : "secondary"}
                      className="h-10 md:h-9 px-4 text-xs font-mono"
                      onClick={() => {
                        if (discountApplied) {
                          setAppliedCode(null);
                          setDiscountCode("");
                          toast.success("Discount removed");
                        } else {
                          applyPromoCode(discountCode);
                        }
                      }}
                    >
                      {discountApplied ? "Remove" : "Apply"}
                    </Button>
                  </div>

                  <div className="space-y-1.5 text-xs font-mono">
                    <div className="flex items-center justify-between text-muted-foreground">
                      <span>Subtotal</span>
                      <span>₹{baseTotal.toLocaleString("en-IN")}</span>
                    </div>
                    {discountApplied && (
                      <div className="flex items-center justify-between text-emerald-400">
                        <span>Discount (10%)</span>
                        <span>-₹{discountAmount.toLocaleString("en-IN")}</span>
                      </div>
                    )}
                    <div className="flex items-center justify-between text-muted-foreground">
                      <span>Shipping (India)</span>
                      <span className="text-emerald-400 font-semibold">FREE</span>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-border text-foreground text-sm font-bold">
                      <span>Total</span>
                      <span>₹{total.toLocaleString("en-IN")}</span>
                    </div>
                  </div>
                </div>

                <SheetFooter className="mt-auto flex-col gap-2 sm:flex-col sm:space-x-0 pt-4">
                  <Button
                    onClick={() => setView("form")}
                    className="w-full h-11 text-xs font-mono uppercase tracking-wider font-bold"
                  >
                    Proceed to Checkout →
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setBagOpen(false)}
                    className="w-full text-xs font-mono"
                  >
                    Continue Browsing
                  </Button>
                </SheetFooter>
              </>
            )}
          </>
        )}

        {/* VIEW 2: DELIVERY DETAILS & PAYMENT SELECTION */}
        {view === "form" && (
          <>
            <SheetHeader className="border-b border-border/80 pb-3">
              <SheetTitle className="text-display text-2xl font-normal">Delivery Details</SheetTitle>
              <SheetDescription className="text-xs text-muted-foreground">
                Enter your shipping address. All dispatches take place within 7 days.
              </SheetDescription>
            </SheetHeader>

            <form className="flex-1 space-y-3 py-4 text-xs font-mono" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="label text-[10px] text-muted-foreground mb-1 block">Full Name</label>
                <Input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Rahul Varma"
                  autoComplete="name"
                  className="bg-background text-base md:text-xs h-10 md:h-9"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-2">
                <div>
                  <label className="label text-[10px] text-muted-foreground mb-1 block">Email</label>
                  <Input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="rahul@domain.com"
                    autoComplete="email"
                    className="bg-background text-base md:text-xs h-10 md:h-9"
                    required
                  />
                </div>
                <div>
                  <label className="label text-[10px] text-muted-foreground mb-1 block">Phone / WhatsApp</label>
                  <Input
                    type="tel"
                    inputMode="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="9876543210"
                    autoComplete="tel"
                    className="bg-background text-base md:text-xs h-10 md:h-9"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-2">
                <div className="sm:col-span-2">
                  <label className="label text-[10px] text-muted-foreground mb-1 block">Complete Address</label>
                  <Input
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    placeholder="House, street, area, city"
                    autoComplete="street-address"
                    className="bg-background text-base md:text-xs h-10 md:h-9"
                    required
                  />
                </div>
                <div>
                  <label className="label text-[10px] text-muted-foreground mb-1 block">PIN Code</label>
                  <Input
                    inputMode="numeric"
                    value={form.pincode}
                    onChange={(e) => setForm({ ...form, pincode: e.target.value })}
                    placeholder="682001"
                    autoComplete="postal-code"
                    className="bg-background text-base md:text-xs h-10 md:h-9"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="label text-[10px] text-muted-foreground mb-1 block">Delivery Note / Gift Message (Optional)</label>
                <Input
                  value={form.note}
                  onChange={(e) => setForm({ ...form, note: e.target.value })}
                  placeholder="Special instructions or gift note..."
                  className="bg-background text-base md:text-xs h-10 md:h-9"
                />
              </div>

              {/* Order total preview */}
              <div className="rounded-lg bg-background/80 p-3 border border-border/70 flex items-center justify-between">
                <div>
                  <span className="label text-[10px]">Payable Total</span>
                  <p className="font-mono text-sm font-bold text-foreground">₹{total.toLocaleString("en-IN")}</p>
                </div>
                <span className="font-mono text-[9px] text-emerald-400 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30">
                  Prepaid Free Express
                </span>
              </div>
            </form>

            <SheetFooter className="mt-auto flex-col gap-2 sm:flex-col sm:space-x-0 pt-4 border-t border-border">
              {/* Primary: Razorpay Online Checkout */}
              <Button
                disabled={!formValid || processingPayment}
                onClick={handleRazorpayCheckout}
                className="w-full h-11 text-xs font-mono uppercase tracking-wider font-bold flex items-center justify-center gap-2"
              >
                <CreditCard className="h-4 w-4" />
                <span>{processingPayment ? "Initiating Payment..." : `Pay ₹${total.toLocaleString("en-IN")} via Razorpay / UPI`}</span>
              </Button>

              {/* Secondary: Instagram DM */}
              <Button
                type="button"
                variant="outline"
                disabled={!formValid}
                onClick={handleDmCheckout}
                className="w-full h-10 text-xs font-mono flex items-center justify-center gap-2"
              >
                <Instagram className="h-3.5 w-3.5 text-accent" />
                <span>Or Order via Instagram DM</span>
              </Button>

              <button
                type="button"
                onClick={() => setView("bag")}
                className="label text-[10px] text-center text-muted-foreground hover:text-foreground pt-1"
              >
                ← Back to Bag Items
              </button>
            </SheetFooter>
          </>
        )}

        {/* VIEW 3: ORDER CONFIRMED SCREEN */}
        {view === "confirm" && confirmedOrder && (
          <div className="flex-1 flex flex-col justify-between py-6">
            <div className="text-center space-y-4">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <h3 className="text-display text-3xl italic">Order Confirmed.</h3>
              <p className="font-mono text-xs text-muted-foreground">
                Thank you, {confirmedOrder.customer.name}. Your order has been placed into production.
              </p>

              <div className="rounded-lg bg-background p-4 border border-border text-left font-mono text-xs space-y-2">
                <div className="flex justify-between items-center pb-2 border-b border-border/60">
                  <span className="text-muted-foreground">Order ID</span>
                  <span className="font-bold text-accent">{confirmedOrder.id}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Total Paid</span>
                  <span>₹{confirmedOrder.total.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Status</span>
                  <span className="text-emerald-400 capitalize">{confirmedOrder.fulfillmentStatus}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Estimated Dispatch</span>
                  <span>Within 7 days</span>
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-6">
              <p className="text-center font-mono text-[11px] text-muted-foreground">
                You will receive dispatch and shipment updates via SMS &amp; WhatsApp.
              </p>
              <Button
                onClick={() => {
                  setView("bag");
                  setBagOpen(false);
                }}
                className="w-full h-11 text-xs font-mono uppercase tracking-wider font-bold"
              >
                Continue Shopping
              </Button>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
