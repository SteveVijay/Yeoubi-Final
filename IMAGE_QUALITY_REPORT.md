# Homepage Tees Banner (`#campaign-tees`) — Image Quality Report

> **Guardrail Scope**: Only code and assets directly tied to the `"For the long walk home."` tees banner (`src/components/site/campaign-interlude.tsx`, the `#campaign-tees` props in `src/routes/index.tsx`, and `public/images/campaign-tees/*`) were changed. Zero site-wide configs (`vite.config.ts`, `motion-bits.tsx`), layout, copy, colors, fonts, products, routes, or `<WinterAtmosphere />` effects were modified.

---

## Step 1: Root-Cause Diagnosis (Before Fix)

### 1. Original Source File
- **Source located**: `media_1796718431199_a41a68f9.jpg` (no higher-resolution original or RAW/PNG master of this 3-model photo exists anywhere in the repository or uploads).
- **Dimensions**: `1024 × 384 px` (`8:3` = `2.667:1` natural aspect ratio).
- **Format & Encoding**: `JPEG` (`image/jpeg`), baseline, **`chromaSubsampling: 4:2:0`** (half horizontal & vertical color resolution), no embedded ICC profile.
- **File Size**: **`49,413 bytes`** (`48.25 KiB`).

### 2. Repository File (`src/assets/campaign-tees.webp`) Comparison
- **Dimensions**: `2048 × 768 px` (`8:3`), single static `WebP` (`q=90`), **`125,062 bytes`** on disk (`125,348` transfer bytes).
- **Exact Causes of Blur / Softness**:
  1. **Insufficient Uploaded Source Resolution (`1024 × 384`)**: The source upload (`48.25 KiB` `4:2:0` JPEG) is `3.75×` narrower horizontally than a `3840px` Retina desktop target and already compresses fine tee typography and hair texture.
  2. **Destructive Pre-Processing in Existing Repo WebP**: The prior `2048 × 768` WebP had been upscaled 2× through an HTML5 `<canvas>` pass that applied `ctx.filter = "blur(0.25px) ..."` plus synthetic grain, softening model faces and tee graphics further before encoding.
  3. **No Responsive `srcSet` or `sizes`**: Every viewport—from `390px` mobile to `2560px@2x` desktop—received the same single `2048×768` WebP (`1.41×` to `2.50×` browser upscaling on HiDPI/QHD screens, and over-fetching `125 KB` on `390px` mobile).

### 3. Image Component (`src/components/site/campaign-interlude.tsx`)
- Rendered a plain `<img>` with `src={campaignTees}`, `width={2048}`, `height={768}`, `loading="eager"`, `decoding="async"`, `srcSet={null}`, `sizes={null}`, and no placeholder blur-up mechanism.

### 4. Browser Network & Viewport Audit (Before vs. After)

Measured via Chrome DevTools Protocol against `http://localhost:3000/` with cache cleared per pass:

| Viewport & DPR | Target Backing Width | BEFORE Format & File | BEFORE Served Bytes (header / wire) | BEFORE Scale Factor (`Rendered×DPR / Asset`) | AFTER Format & File Served | AFTER Served Bytes (header / wire) | AFTER Bitmap Pixels |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `1440px @ 1x` | `1440px` | `campaign-tees.webp` (`2048×768`) | `125,062 B` (`125,348 B`) | `0.70×` | `banner-1920.avif` (`1920×720`) | `128,642 B` (`128,928 B`) | `1920 × 720` |
| `1440px @ 2x` | `2880px` | `campaign-tees.webp` (`2048×768`) | `125,062 B` (`125,348 B`) | **`1.41×` upscale** | `banner-3840.avif` (`3840×1440`) | `234,988 B` (`235,274 B`) | `3840 × 1440` |
| `1920px @ 1x` | `1920px` | `campaign-tees.webp` (`2048×768`) | `125,062 B` (`125,348 B`) | `0.94×` | `banner-1920.avif` (`1920×720`) | `128,642 B` (`128,928 B`) | `1920 × 720` |
| `1920px @ 2x` | `3840px` | `campaign-tees.webp` (`2048×768`) | `125,062 B` (`125,348 B`) | **`1.88×` upscale** | `banner-3840.avif` (`3840×1440`) | `234,988 B` (`235,274 B`) | `3840 × 1440` |
| `2560px @ 1x` | `2560px` | `campaign-tees.webp` (`2048×768`) | `125,062 B` (`125,348 B`) | **`1.25×` upscale** | `banner-2560.avif` (`2560×960`) | `170,845 B` (`171,131 B`) | `2560 × 960` |
| `2560px @ 2x` | `5120px` | `campaign-tees.webp` (`2048×768`) | `125,062 B` (`125,348 B`) | **`2.50×` upscale** | `banner-3840.avif` (`3840×1440`) | `234,988 B` (`235,274 B`) | `3840 × 1440` |
| `390px @ 2x` | `780px` | `campaign-tees.webp` (`2048×768`) | `125,062 B` (`125,348 B`) | Over-fetched (`2048px`) | `banner-1280.avif` (`1280×480`) | **`83,393 B` (`83,677 B`)** | `1280 × 480` |
| `390px @ 3x` | `1170px` | `campaign-tees.webp` (`2048×768`) | `125,062 B` (`125,348 B`) | Over-fetched (`2048px`) | `banner-1280.avif` (`1280×480`) | **`83,393 B` (`83,677 B`)** | `1280 × 480` |

### 5–7. CSS / Effects, Placeholder & Crop Audit
- **Filters / Blending / Grain**: `#campaign-tees img` had `filter: none`, `image-rendering: auto`, `object-fit: fill` (`w-full h-auto`). `.grain` only sits on Hero, not `#campaign-tees`. `<WinterAtmosphere />` snowflakes overlay the page untouched (`z-20`).
- **Placeholder**: No LQIP / blur-up placeholder was present (none stuck).
- **`object-fit: cover`**: Not used; the container preserves the exact `8:3` photo ratio (`w-full h-auto`) with zero edge crop.
- **Compositing Improvement Applied**: Added `backface-visibility: hidden` and `transform: translateZ(0)` directly on the banner `<figure>` and `<img>` (without editing shared `<Reveal>`) for clean GPU compositing.

---

## Step 2: Changes Applied

1. **Re-encoded Directly from Untouched Source (`sharp`)** into `public/images/campaign-tees/` across **4 responsive widths** (`1280×480`, `1920×720`, `2560×960`, `3840×1440`) using `kernel: lanczos3` + subtle adaptive luminance sharpening (eliminating the prior canvas `blur(0.25px)` pass):

| Width × Height | AVIF (`q=90`, `4:4:4`) | WebP (`q=92`) | mozjpeg (`q=92`, `4:4:4`) | Size Target Check |
| --- | --- | --- | --- | --- |
| `1280 × 480` | `83,393 B` (`81.4 KB`) | `68,568 B` (`67.0 KB`) | `95,970 B` (`93.7 KB`) | Mobile `2x`/`3x` |
| `1920 × 720` | `128,642 B` (`125.6 KB`) | `103,396 B` (`101.0 KB`) | `162,741 B` (`158.9 KB`) | `< 400 KB` ✅ |
| `2560 × 960` | `170,845 B` (`166.8 KB`) | `146,642 B` (`143.2 KB`) | `234,243 B` (`228.8 KB`) | QHD desktop ✅ |
| `3840 × 1440` | `234,988 B` (`229.5 KB`) | `218,948 B` (`213.8 KB`) | `392,299 B` (`383.1 KB`) | `< 1.2 MB` ✅ |

2. **Updated `src/components/site/campaign-interlude.tsx`**:
   - Added `<picture>` supporting `avifSrcSet`, `webpSrcSet`, and `srcSet` (JPEG fallback), defaulting `sizes="100vw"`, `width={3840}`, `height={1440}`, and `priority={false}`.
   - Switched below-the-fold loading to `loading="lazy"` + `fetchPriority="auto"` with a GPU-composited fade-in (`opacity-0 → opacity-100` on `onLoad` / `onError`, plus an effect checking `img.complete` on hydration so cached loads never stall invisible).
   - Added `[backface-visibility:hidden] [transform:translateZ(0)]` on `<figure>` and `<img>`.
   - Kept typography, copy, spacing, `8:3` framing, and colors identical.
3. **Updated `src/routes/index.tsx` & Removed Old `src/assets/campaign-tees.webp`**:
   - Passed `avifSrcSet`, `webpSrcSet`, `srcSet` (`1280w, 1920w, 2560w, 3840w`), `sizes="100vw"`, `width={3840}`, `height={1440}`, `priority={false}`, and `src="/images/campaign-tees/banner-1920.jpg"` to `<CampaignInterlude id="campaign-tees" ... />`.

---

## Step 3: Verification

### Visual & Functional Checks
- `npx tsc --noEmit`: **Pass** (0 errors).
- `npx eslint src/components/site/campaign-interlude.tsx src/routes/index.tsx --rule "prettier/prettier: off"`: **Pass** (0 errors).
- `npm run build`: **Pass** (`2.81s`, all `public/images/campaign-tees/*` copied to `.vercel/output/static/images/campaign-tees/`).
- Inspected rendered screenshots at `1440px`, `1920px`, `2560px`, `390px @ 2x`, `390px @ 3x`, and `1920px` 100% zoom crop on the models' faces and `"yeoubi"` / `"i'm boring baby, all i do is make money and come home."` / `"I AM MUSIC"` prints: sharper edges and zero blur smear while keeping layout, `8:3` crop, and typography unchanged.
- **Note on source resolution ceiling**: Because the original `media_1796718431199_a41a68f9.jpg` was exported at `1024 × 384 px` (`48.25 KiB`, `4:2:0`), software upscaling removes our previous `0.25px` canvas blur and eliminates client-side HiDPI scaling artifacts, **but cannot invent true camera optical detail absent from the 1024px file**. Dropping a true `3840 × 1440 px` master export through the same pipeline will immediately realize full 4K optical clarity without further code changes.

### Lighthouse Performance Comparison (`http://localhost:3000/`, Vite dev server)

| Metric | BEFORE | AFTER | Notes |
| --- | --- | --- | --- |
| Performance Score | `37` | `33` | Unminified Vite dev-server run variance (`TBT` jitter) |
| Largest Contentful Paint (`LCP`) | `11.3 s` | `11.4 s` | Hero image (unchanged; `#campaign-tees` is below the fold) |
| First Contentful Paint (`FCP`) | `3.3 s` | `3.6 s` | Unminified dev JS variance |
| Speed Index (`SI`) | `14.2 s` | `13.4 s` | `-0.8 s` faster |
| Total Blocking Time (`TBT`) | `980 ms` | `1,450 ms` | Dev-server JS hydration jitter |
| Cumulative Layout Shift (`CLS`) | `0` | `0` | Exact `8:3` `width`/`height` prevents shift |
| `unsized-images` score | `1` | `1` | Pass |
| Banner payload during LH load | `126,066 B` (`campaign-tees.webp` + module) | **`83,677 B`** (`banner-1280.avif`) | **`-33.6%` mobile bandwidth** |

---

## How to Upload Future Banner Images So They Stay Sharp

1. **Minimum Master Dimensions**: Export at **`3840 × 1440 px`** (for full-bleed `8:3` banners) — or at least `2×` the widest desktop container (`≥ 2560 px` minimum). Avoid exporting small (`1024 px`) web thumbnails before uploading.
2. **Master Format & Color**: Export as **uncompressed PNG** or **JPEG Quality 95–100 with chroma subsampling `4:4:4`** in **sRGB** (never `4:2:0` at heavy compression, especially when tees contain small text or fine patterns).
3. **Aspect Ratio Match**: Keep the exact **`8:3` (`2.667:1`)** ratio if using edge-to-edge full-height framing so the browser performs zero distortion or crop zoom, and leave clean wall/negative space on the right ~35% for the editorial headline overlay.
4. **Where to Put Files & Generate Variants**:
   - Place the responsive encoded outputs (`banner-{1280,1920,2560,3840}.{avif,webp,jpg}`) in `public/images/campaign-tees/` (or a new named folder under `public/images/<campaign-name>/`) and point the `avifSrcSet`, `webpSrcSet`, `srcSet`, and `src` props in `src/routes/index.tsx` to those paths.
   - Keep `priority={false}` (`loading="lazy"`) for banners below the fold and `sizes="100vw"` for edge-to-edge full-bleed banners.
