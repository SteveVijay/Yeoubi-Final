# YEOUBI — Effects & Interaction Audit (EFFECTS_AUDIT.md)

This audit documents every visual effect, animation, motion curve, micro-interaction, and layout transition currently present on the production YEOUBI website (https://yeoubi.in) and implemented in the codebase.

---

## 1. Signature Motion Tokens & Curves

- **Primary Easing (`EASE`)**: `[0.22, 1, 0.36, 1]` (Cubic Bézier — snappy deceleration curve with gentle settle). Defined in `@/lib/motion.ts`.
- **Spring Curves**:
  - Hero parallax: `{ stiffness: 220, damping: 30, restDelta: 0.0001 }`
  - Manifesto word scroll-sync: `{ stiffness: 180, damping: 26, restDelta: 0.0005 }`
- **Grain Overlay (`.grain`)**: Fixed SVG turbulence texture filter (`baseFrequency: 0.9`, `numOctaves: 2`, `opacity: 0.06`, `mix-blend-mode: overlay`).

---

## 2. Product Card Hover & Interaction (Homepage & Collections)

- **Container Aspect Ratio**: Fixed `aspect-[3/4]` with `bg-black rounded-md overflow-hidden`. Prevents all layout shift (CLS: 0).
- **Image Hover Crossfade**:
  - Front image: `transition-opacity duration-700 ease-out`, fades from `opacity-100` to `opacity-0` when back image is present.
  - Back/alternate image: `opacity-0 group-hover:opacity-100 transition-opacity duration-700 ease-out`.
  - Image scale: Inner wrapper transitions with `transition-transform duration-700 ease-out group-hover:scale-105`.
- **"View Piece →" CTA Reveal**:
  - Hidden at resting state (`opacity-0 translate-y-2`).
  - Smooth slide up and fade on card hover: `group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300`.
  - White pill on dark surface with bold uppercase mono typography (`text-[11px] font-mono tracking-wider font-bold shadow-md`).
- **Product Title & Meta Hover**:
  - Title transitions from `text-foreground` to `text-accent` (`transition-colors duration-200`).
  - Card elevation shadow elevates with `transition-all duration-500 group-hover:shadow-xl`.
- **Badge Overlays**:
  - Top-left: Material/GSM badge (`bg-background/85 text-foreground backdrop-blur-md border border-border/50`).
  - Top-right: Drop chapter pill (`bg-accent text-background font-bold` for Drop 02, `bg-background/80 text-muted-foreground` for Originals).

---

## 3. Product Page Behavior & Interactions

- **Gallery Aspect Ratio & Hover**:
  - Main hero display `aspect-[3/4]` with `bg-black rounded-lg overflow-hidden`.
  - Zoom effect: `transition duration-500 ease-out group-hover:scale-105`.
- **Front / Back (or Primary / Alternate) Toggle**:
  - Segmented pill buttons below the image.
  - Active state: `bg-foreground text-background border border-foreground font-semibold`.
  - Inactive state: `bg-surface text-muted-foreground border border-border hover:text-foreground transition`.
- **Size Selector**:
  - Grid/flex of sizing pills.
  - Selected state: highlighted with high contrast foreground border.
  - Out-of-stock state: struck through / disabled.
- **Add to Bag Button**:
  - Full width primary button with hover brightness/scale feedback.
  - Feedback state: Transitions to "Added to Bag" with green checkmark toast via `sonner`.
  - Out of stock state: Disabled with clear status label.
- **Accordion Animations**:
  - Smooth height animation with Radix UI Collapsible / Accordion and Tailwind transitions (`data-[state=open]:animate-accordion-down`, `data-[state=closed]:animate-accordion-up`).

---

## 4. Scroll & Reveal Animations

- **`<Reveal />` Component**:
  - Uses `useInView(ref, { once: true, margin: "-10% 0px" })`.
  - Smooth vertical slide: `initial={{ opacity: 0, y: 40 }}`, `animate={{ opacity: 1, y: 0 }}`.
  - Duration: `1.0s`, Easing: `EASE`.
- **`<SplitWords />` Component**:
  - Splits headline text into individual words wrapped in clipping containers.
  - Word slide-up: `initial={{ y: "110%" }}`, `animate={{ y: "0%" }}` with stagger delay `0.15 + index * 0.06s`.
- **Manifesto Word-by-Word Scroll Scrubber**:
  - Smooth spring scroll progress scrubber.
  - Each word dynamically transitions from `opacity: 0.18, y: 4px` to `opacity: 1.0, y: 0px` as the section scrolls into focus.
  - Background artwork undergoes smooth parallax scale (`1.02` → `1.08`) and translation (`-4%` → `+4%`).

---

## 5. Marquee Ticker

- Continuous linear infinite translation: `keyframes marquee { 0% { transform: translate3d(0,0,0); } 100% { transform: translate3d(-100%,0,0); } }`.
- Speed: `38s linear infinite`.
- Pause on hover: `hover:[animation-play-state:paused]`.
- Korean hangul `여우비` and drop highlights highlighted in italic accent color.

---

## 6. Preloader & Page Transitions

- **First-load Preloader**:
  - Fullscreen overlay `fixed inset-0 z-[100] bg-background`.
  - Wordmark animates in `opacity: 0, scale: 0.92, y: 6` → `opacity: 1, scale: 1, y: 0` (0.8s, `EASE`).
  - Meta tags "Chapter 01 — Unisex" and "100%" fade in at `0.3s` and `0.5s`.
  - Dismissal: Slides cleanly off top `y: 0` → `y: "-100%"` at `1.5s` delay with `1.1s` duration.

---

## 7. Navigation & Header

- **Header Scrolled State**:
  - Switches from transparent overlay (`mix-blend-difference`) to glassmorphic solid background (`bg-background/90 backdrop-blur-md border-b border-border/80 shadow-sm`) when `window.scrollY > 30px`.
- **Bag Counter Bump**:
  - Reacts to cart additions with a 500ms CSS scale bump animation (`setBump(true)`).
- **Mobile Menu Drawer**:
  - Smooth sliding navigation with hamburger-to-close rotation (`rotate: 90deg` over 300ms `easeInOut`).
  - Body scroll locking while active.

---

## 8. Filter Pills & Collection Re-layout

- Responsive horizontal scroll on mobile with `-mx-6 px-6 no-scrollbar` for smooth touch gliding.
- Active pill: `bg-foreground text-background font-bold shadow` or `bg-accent text-background font-bold` for special drops.
- Inactive pill: `bg-surface text-muted-foreground border border-border/50 hover:text-foreground`.
- Grid elements animate in smoothly on filter change using `<Reveal />` stagger delays.

---

## 9. Accessibility & Reduced Motion

- All animations respect `prefers-reduced-motion: reduce`.
- Selection color: `::selection { background: var(--color-accent); color: var(--background); }`.
- Custom scrollbar styling: Hide native scrollbar while providing full keyboard and wheel scroll capability.
- Keyboard accessible: Focus-visible rings on interactive buttons and links.

---

## 10. Parity Status Across Categories

| Feature / Effect | Tees (Drop 01 & 02) | Scarves (Drop 02) | Accessories (Drop 03) |
| :--- | :---: | :---: | :---: |
| Image Crossfade on Hover (Dual Image) | ✅ Supported | ✅ Supported | ✅ Supported (Every piece has 2 images) |
| Aspect Ratio Stability (`aspect-[3/4]`) | ✅ Supported | ✅ Supported | ✅ Supported |
| Image Scale on Hover (105%) | ✅ Supported | ✅ Supported | ✅ Supported |
| "View Piece →" Card CTA Reveal | ✅ Supported | ✅ Supported | ✅ Supported |
| Title Accent Color Transition | ✅ Supported | ✅ Supported | ✅ Supported |
| Product Page Primary/Alt Toggle | ✅ Supported ("Front/Back") | ✅ Supported ("Full/Detail") | ✅ Supported ("Macro/On-body") |
| Product Page Macro Zoom | ✅ Supported | ✅ Supported | ✅ Enhanced for Jewelry |
| Sizing / Variant Selector Pills | ✅ Supported (XS–2XL) | ✅ Supported (55cm / 80cm) | ✅ Supported (Ring sizes, lengths, pair/single) |
| Size Guide / How to Measure Modal | ✅ Supported | ✅ Supported | ✅ Supported (Rings, waist, neck guides) |
| Add to Bag Feedback & Toast | ✅ Supported | ✅ Supported | ✅ Supported |
| Accordion Spec Sheets | ✅ Supported | ✅ Supported | ✅ Supported (Material, Finish, Care) |
