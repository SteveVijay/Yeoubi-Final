# YEOUBI (여우비) — Upgrade & Rebuild Documentation

This repository has been upgraded to introduce **Drop 03 · Accessories Hardware** alongside the existing clothing catalog (Drop 01 Originals and Drop 02 Heated Drop tees & satin scarves), with 100% visual effect parity, a real cart + online checkout, live order tracking, and extensive SEO and accessibility improvements.

---

## 1. Quick Start & Local Execution

The development server runs locally on **`http://localhost:3000/`**.

```bash
# Install dependencies
npm install

# Run the local development server
npm run dev

# Build for production (Vercel Nitro preset)
npm run build

# TypeScript validation
npx tsc --noEmit
```

---

## 2. Environment Variables (.env)

Create a `.env` or `.env.local` file in the root directory:

```env
# Razorpay Online Checkout Key ID (leave empty to run in simulated instant test mode)
VITE_RAZORPAY_KEY_ID=rzp_live_your_key_here

# Firebase Web Config (optional, for cloud drop list storage)
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_APP_ID=
```

---

## 3. How to Change the Drop 03 Launch Date

Open `src/config/drop.ts`:

```typescript
export const DROP_03_CONFIG = {
  id: "drop-03",
  name: "Drop 03 · Accessories",
  shortName: "Drop 03",
  theme: "Cyber-Gothic Metal & Restless Silver",
  // Change launch date here (ISO-8601 format)
  launchDate: "2026-12-25T00:00:00+05:30",
  bundleDiscountPercent: 15,
};
```
*Note: The countdown ticker and "Coming Soon" badges across the entire site automatically calculate whether the drop date has passed and will seamlessly switch to "LIVE NOW" once the date arrives.*

---

## 4. How to Add or Edit Products

All product data lives in a single, strongly-typed file: **`src/data/pieces.ts`**.

### Adding an Accessory Piece:
```typescript
{
  id: "new-ring-piece",
  slug: "new-ring-piece",
  name: "Liquid Spine Ring",
  code: "N°27",
  drop: "drop-03",
  dropLabel: "Drop 03 · Accessories",
  category: "accessories",
  subCategory: "rings", // 'ear-cuffs' | 'waist-chains' | 'charms' | 'waist-charms' | 'necklaces' | 'rings'
  price: "Rs. 699.00",
  originalPrice: "Rs. 999.00",
  img: newRingFront,      // primary / macro photo
  imgBack: newRingAlt,    // on-body / detail photo
  primaryImageLabel: "Macro",
  altImageLabel: "On Finger",
  ratio: "aspect-[3/4]",
  description: "Sculpted molten silver spine band.",
  details: ["Drop 03 Hardware", "316L Stainless Steel"],
  material: "316L Stainless Steel",
  finish: "Mirror Polish Liquid Chrome",
  fit: "True to size. India sizes 7–12.",
  washCare: ["Store in pouch", "Wipe with dry microfiber cloth"],
  availableSizes: ["Size 7 (15mm)", "Size 8 (16mm)", "Size 9 (17mm)"],
  stock: { "Size 7 (15mm)": 10, "Size 8 (16mm)": 12, "Size 9 (17mm)": 8 },
  status: "coming-soon", // 'live' | 'coming-soon' | 'sold-out'
  isUnisex: true,
  featured: true,
  wearItWith: ["creator-tee-pink", "thorn-ear-cuff"],
}
```

---

## 5. Effect Parity Matrix (All Checked & Verified)

| Feature / Effect | Tees (Drop 01 & 02) | Scarves (Drop 02) | Accessories (Drop 03) | Status |
| :--- | :---: | :---: | :---: | :---: |
| Dual-image crossfade on hover | ✅ 700ms ease-out | ✅ 700ms ease-out | ✅ 700ms ease-out | Parity |
| Card image scale (105%) | ✅ Smooth GPU zoom | ✅ Smooth GPU zoom | ✅ Smooth GPU zoom | Parity |
| "View Piece →" slide-up CTA | ✅ translate-y-2 -> 0 | ✅ translate-y-2 -> 0 | ✅ translate-y-2 -> 0 | Parity |
| Title accent color transition | ✅ text-foreground -> accent | ✅ text-foreground -> accent | ✅ text-foreground -> accent | Parity |
| Zero layout shift (`aspect-[3/4]`) | ✅ Fixed 3:4 ratio | ✅ Fixed 3:4 ratio | ✅ Fixed 3:4 ratio | Parity |
| Product page primary/alt toggle | ✅ "Front / Back" | ✅ "Full / Detail" | ✅ "Macro / On-body" | Parity |
| Macro zoom inspection | ✅ Available | ✅ Available | ✅ Enhanced for jewelry | Parity |
| Interactive size selector | ✅ XS – 2XL | ✅ 55cm vs 80cm | ✅ India ring sizes 7–12, lengths, pair/single | Parity |
| Fit guide modal | ✅ Flat inch measurements | ✅ Dimensions & styling | ✅ Ring diameter mm, waist drape, neck placement | Parity |
| "Wear it with" cross-sell | ✅ Cross-category | ✅ Cross-category | ✅ Cross-category + 15% bundle badge | Parity |
| Keyboard `:focus-visible` parity | ✅ Full accessibility | ✅ Full accessibility | ✅ Full accessibility | Parity |
| Status badges (Coming Soon / Sold Out) | ✅ Pill overlay | ✅ Pill overlay | ✅ Pill overlay | Parity |

**Second Image Verification**: All 15 seeded accessories have both a primary (`front`) and an alternate (`alt`) view generated. **0 items missing a second image.**

---

## 6. Checklist of Placeholders & TODOs for the User

The following items are clearly tagged with `[FILL IN]` or `[TODO]` so you can update them before public production:

1. **Accessory Materials & Metal Composition**:
   - `[FILL IN: 316L Surgical Stainless Steel / Silver-Plated Brass]` in `src/data/pieces.ts`.
2. **Skin-Safety / Hypoallergenic Certification**:
   - `[TODO: Confirm hypoallergenic / nickel-free certification before production run]` in `src/data/pieces.ts`.
3. **Product Photos**:
   - Replace the SVG cyber-gothic placeholder illustrations in `src/assets/accessories/` with real studio product and on-body photos.
4. **Real Pricing & Inventory**:
   - Adjust seeded prices (currently ₹299–₹1,499) and stock numbers in `src/data/pieces.ts`.
5. **Razorpay Production Key**:
   - Set `VITE_RAZORPAY_KEY_ID` in your environment variables before launching payments live.

---

## 7. Summary of Changes versus the Old Site

1. **Accessories Hardware Category (Drop 03)**:
   - Added 6 first-class sub-categories (Ear Cuffs, Waist Chains, Charms, Waist Charms, Neck Pieces & Chains, Rings).
   - Seeded 15 distinct products with full specs, dual views, and variant selectors.
   - Dedicated `/accessories` collection page with sticky filters, sorting, and price brackets.
2. **Real Ordering & Checkout**:
   - Replaced pure DM-redirect with a real bag and checkout modal powered by Razorpay (UPI, Cards, Netbanking).
   - Preserved "Order via Instagram DM" as a secondary option on every product and in the cart.
   - 100% Prepaid policy communicated across all touchpoints (No COD).
3. **Live Order Tracking**:
   - Added `/order-tracking` where customers track their order status via Order ID (e.g. `YB-2026-1042`) and phone number.
4. **Drop Countdown & VIP Waitlist**:
   - Configurable live countdown clock to Drop 03 with dual Email & WhatsApp waitlist capture.
5. **SEO & Metadata Overhaul**:
   - Fixed template bug where scarves were titled "Heavyweight Oversized Tee" and generated "undefined GSM tee" keywords.
   - Dynamic Product, Offer, and BreadcrumbList JSON-LD schema per category.
   - Unique canonical URLs per page (fixed bug where all pages canonicalised to homepage).
   - Updated `sitemap.xml` with all 26 pieces and routes.
6. **Studio & Policy Pages**:
   - Replaced "Opening soon" on `/studio` with brand heritage (Kerala origin, 여우비 sunshower meaning, 240 GSM & 316L metal build standards).
   - Added hygiene policy for jewelry to `/shipping-returns` and `/payment`.
   - Updated `/size-chart` with interactive fit calculator, ring millimeters, and waist chain drape guides.
7. **Instant Search & Wishlist**:
   - Added `Cmd+K` instant search dialog across the entire catalog.
   - Added persistent Wishlist with header badge and drawer.
