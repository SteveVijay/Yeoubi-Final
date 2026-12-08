# Homepage Tees Banner (`#campaign-tees`) — Image Quality Report

> **Guardrail Scope**: Only code and assets directly tied to the `"For the long walk home."` tees banner (`src/components/site/campaign-interlude.tsx`, the `#campaign-tees` props in `src/routes/index.tsx`, and `public/images/campaign-tees/*`) were changed. Zero site-wide configs (`vite.config.ts`, `motion-bits.tsx`), layout, copy, colors, fonts, products, routes, or `<WinterAtmosphere />` effects were modified.

---

## Root-Cause Diagnosis

1. **Chat Upload Downscaling (`1024px` cap)**:
   - Images pasted or uploaded via chat attachments (`media_1796718431199_a41a68f9.jpg`, `media_1796733290695_3712cd65.png`) were automatically downscaled by the upload channel to **`1024px` wide** (`1024 × 384 px` / `1024 × 428 px`), losing ~90% of the studio pixels before reaching the codebase.
   - Placing the unresized Canva export directly inside the workspace (`src/assets/Untitled design (30).png`) provided the untouched **`3440 × 1440 px` (`2,557,154 B`)** RGBA PNG master.
2. **Letterbox Padding**:
   - `Untitled design (30).png` contained `75px` transparent top and `75px` transparent bottom padding around an exact **`3440 × 1290 px` (`8:3` = `2.667:1`)** opaque photo frame.
3. **Prior Repo WebP Blur & Missing `<picture>` `srcSet`**:
   - The earlier `src/assets/campaign-tees.webp` (`2048 × 768`, `125,062 B`) was generated from the `1024px` file with a `<canvas>` `blur(0.25px)` filter and served as a single eager `<img>` with no `srcSet` or `sizes`, causing `1.41×–2.50×` HiDPI upscaling on desktop/Retina screens and over-fetching on `390px` mobile.

---

## Final Production Pipeline (From `3440 × 1290` Active Master)

Using `sharp`, the exact opaque `3440 × 1290` (`left: 0, top: 75, width: 3440, height: 1290`) region was extracted with zero top/bottom margin and encoded via `lanczos3` across 4 responsive breakpoints into `public/images/campaign-tees/`:

| Width × Height | AVIF (`q=92`, `4:4:4`) | WebP (`q=94`) | mozjpeg (`q=93`, `4:4:4`) | Budget Target |
| --- | --- | --- | --- | --- |
| `1280 × 480` | `97,771 B` (`95.5 KB`) | `74,084 B` (`72.3 KB`) | `111,089 B` (`108.5 KB`) | Mobile `2x`/`3x` ✅ |
| `1920 × 720` | `172,272 B` (`168.2 KB`) | `135,404 B` (`132.2 KB`) | `205,081 B` (`200.3 KB`) | `< 400 KB` ✅ |
| `2560 × 960` | `249,290 B` (`243.4 KB`) | `200,088 B` (`195.4 KB`) | `309,246 B` (`302.0 KB`) | QHD desktop ✅ |
| `3840 × 1440` | `392,445 B` (`383.2 KB`) | `320,260 B` (`312.8 KB`) | `544,777 B` (`532.0 KB`) | `< 1.2 MB` ✅ |

---

## Component & Browser Verification

- **`src/components/site/campaign-interlude.tsx`**:
  - Uses `<picture>` (`image/avif` -> `image/webp` -> `<img>` JPEG fallback), `sizes="100vw"`, explicit `3840 × 1440` aspect dimensions (`0` CLS), `loading="lazy"` (`priority={false}`), GPU-pinned compositing (`backface-visibility: hidden`, `transform: translateZ(0)`), and hydration-safe fade-in.
- **Verified Chrome DevTools Protocol Results (Before vs. Final `3440px` Master)**:

| Viewport & DPR | BEFORE (`campaign-tees.webp` 2048px) | AFTER (`3440×1290` Master AVIF) |
| --- | --- | --- |
| `1440px @ 1x` | `125,348 B` | `banner-1920.avif` (`172,558 B`) |
| `1440px @ 2x` | `125,348 B` (`1.41×` upscale) | `banner-3840.avif` (`392,731 B`) |
| `1920px @ 1x` | `125,348 B` | `banner-1920.avif` (`172,558 B`) |
| `1920px @ 2x` | `125,348 B` (`1.88×` upscale) | `banner-3840.avif` (`392,731 B`) |
| `2560px @ 1x` | `125,348 B` (`1.25×` upscale) | `banner-2560.avif` (`249,576 B`) |
| `2560px @ 2x` | `125,348 B` (`2.50×` upscale) | `banner-3840.avif` (`392,731 B`) |
| `390px @ 2x / 3x` | `125,348 B` (over-fetch) | `banner-1280.avif` (`98,055 B`) |

- **`npm run build`**: Pass (`2.10s`).

---

## Future Banner Upload Guide
1. Always drop full-resolution exports (**`3440 × 1290` or `3840 × 1440` PNG / JPEG Q95+ `4:4:4`**) directly into the workspace folder on disk rather than sending through chat (chat attachments are capped at `1024px`).
2. Keep exact **`8:3`** proportions (avoid top/bottom white/black letterbox padding) with negative space on the right ~35% for the editorial headline overlay.
3. Re-encode responsive `1280 / 1920 / 2560 / 3840` AVIF, WebP, and 4:4:4 JPEG files into `public/images/campaign-tees/`.
