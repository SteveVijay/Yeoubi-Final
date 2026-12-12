import artGalleriesFront from "@/assets/1000821429.webp";
import artGalleriesBack from "@/assets/1000821423.webp";

import ringerFront from "@/assets/1000821437.webp";
import ringerBack from "@/assets/1000821422.webp";

import archiveFront from "@/assets/1000821428.webp";
import archiveBack from "@/assets/1000821421.webp";

// Drop 2 Clothing Assets
import creatorPinkFront from "@/assets/drop2/creator-pink-front.webp";
import creatorPinkBack from "@/assets/drop2/creator-pink-back.webp";

import creatorBlueFront from "@/assets/drop2/creator-blue-front.webp";
import creatorBlueBack from "@/assets/drop2/creator-blue-back.webp";

import playboiWhiteFront from "@/assets/drop2/playboi-white-front.webp";
import playboiWhiteBack from "@/assets/drop2/playboi-white-back.webp";

import playboiBlackFront from "@/assets/drop2/playboi-black-front.webp";
import playboiBlackBack from "@/assets/drop2/playboi-black-back.webp";

import playboiButterFront from "@/assets/drop2/playboi-butter-front.webp";
import playboiButterBack from "@/assets/drop2/playboi-butter-back.webp";

import brotherhoodScarf from "@/assets/drop2/brotherhood-scarf.webp";
import algaeScarf from "@/assets/drop2/algae-scarf.webp";
import leopardRosetteScarf from "@/assets/drop2/leopard-rosette-scarf.webp";
import rainingCatsScarf from "@/assets/drop2/raining-cats-and-dogs-scarf.webp";

// Drop 3 Accessories Assets
import orbitCuffFront from "@/assets/accessories/orbit-cuff-front.webp";
import chromeFangEarCuffFront from "@/assets/accessories/chrome-fang-ear-cuff-front.webp";
import solsticeWaistChainFront from "@/assets/accessories/solstice-waist-chain-front.webp";
import solsticeWaistChainAlt from "@/assets/accessories/solstice-waist-chain-alt.webp";
import relicBloomWaistChainFront from "@/assets/accessories/relic-bloom-waist-chain-front.webp";
import relicBloomWaistChainAlt from "@/assets/accessories/relic-bloom-waist-chain-alt.webp";
import spikedCrossWaistCharmFront from "@/assets/accessories/spiked-cross-waist-charm-front.jpg";
import spikedCrossWaistCharmAlt from "@/assets/accessories/spiked-cross-waist-charm-alt.svg";
import skullLockWaistCharmFront from "@/assets/accessories/skull-lock-waist-charm-front.svg";
import skullLockWaistCharmAlt from "@/assets/accessories/skull-lock-waist-charm-alt.svg";
import vesperChainFront from "@/assets/accessories/vesper-chain-front.webp";
import vesperChainAlt from "@/assets/accessories/vesper-chain-alt.webp";
import vesperChainDetail from "@/assets/accessories/vesper-chain-detail.webp";
import bloodlineChainFront from "@/assets/accessories/bloodline-chain-front.webp";
import bloodlineChainAlt from "@/assets/accessories/bloodline-chain-alt.webp";
import bloodlineChainDetail from "@/assets/accessories/bloodline-chain-detail.webp";
import vangroveRingFront from "@/assets/accessories/vangrove-ring-front.webp";
import vangroveRingAlt from "@/assets/accessories/vangrove-ring-alt.webp";
import stardustRingFront from "@/assets/accessories/stardust-ring-front.webp";
import stardustRingAlt from "@/assets/accessories/stardust-ring-alt.webp";
import novaRingFront from "@/assets/accessories/nova-ring-front.webp";
import novaRingAlt from "@/assets/accessories/nova-ring-alt.webp";

/** Available sizes across apparel pieces. */
export const SIZES = ["XS", "S", "M", "L", "XL", "2XL"] as const;
export type Size = (typeof SIZES)[number];

export const SCARF_SIZES = ["55×55 cm", "80×80 cm"] as const;
export type ScarfSize = (typeof SCARF_SIZES)[number];

export type PieceCategory = "tees" | "scarves" | "accessories";
export type AccessorySubCategory =
  | "ear-cuffs"
  | "waist-chains"
  | "waist-charms"
  | "necklaces"
  | "rings";

export type DropChapter = "drop-01" | "drop-02" | "drop-03";
export type ProductStatus = "live" | "sold-out" | "coming-soon";

export type VariantSpec = {
  type: "size" | "length" | "pair_option" | "charm_set" | "ring_size";
  label: string;
  options: {
    id: string;
    label: string;
    sublabel?: string;
    priceDelta?: number;
    inStock: boolean;
  }[];
};

export type Piece = {
  id: string;
  /** URL-safe identifier used for the dedicated product page: /product/$slug */
  slug: string;
  name: string;
  /** Human-readable piece code, e.g. "N°01" */
  code: string;
  /** Drop identifier */
  drop: DropChapter;
  dropLabel: string;
  category: PieceCategory;
  subCategory?: AccessorySubCategory;
  /** Sale / current display price in INR */
  price: string;
  /** Original / MRP — shown struck-through alongside the sale price */
  originalPrice?: string;
  /** Primary front / macro image */
  img: string;
  /** Optional back / detail / on-body photo */
  imgBack?: string;
  /** Gallery images array for deep inspection */
  images?: string[];
  /** Custom labels per gallery image when more than two views exist */
  imageLabels?: string[];
  /** Label for primary image view ("Front" or "Macro" or "Product") */
  primaryImageLabel?: string;
  /** Label for alternate image view ("Back" or "On-body" or "Detail") */
  altImageLabel?: string;
  /** Custom Tailwind classes for the front image */
  imageClass?: string;
  /** Custom Tailwind classes for the back image */
  imageClassBack?: string;
  /** Tailwind aspect-ratio class */
  ratio: string;
  description: string;
  details: string[];
  fabric?: string;
  material?: string;
  finish?: string;
  designAndFeel?: string;
  quality?: string;
  gsm?: number;
  fit: string;
  washCare: string[];
  availableSizes: string[];
  /** Per-size / variant stock count. 0 = out of stock. */
  stock: Record<string, number>;
  /** Overall product lifecycle status */
  status: ProductStatus;
  isUnisex: boolean;
  featured?: boolean;
  tags?: string[];
  /** Cross-selling recommendation slugs */
  wearItWith?: string[];
  /** Variant specifications for interactive selectors */
  variantSpec?: VariantSpec;
  /** Linked colorways for switching finishes on the product page */
  colorways?: {
    label: string;
    slug: string;
    swatch: string;
  }[];
  /** Bundle / Stack group id */
  bundleGroup?: string;
};

/** A single item in the shopping bag. */
export type BagItem = {
  code: string;
  name: string;
  price: string;
  size: string;
  slug: string;
  img?: string;
  category?: PieceCategory;
  bundleDiscountApplied?: boolean;
};

export const pieces: Piece[] = [
  // ==========================================
  // DROP 02 (DRP'01-02) — TEES (Rs. 799)
  // ==========================================
  {
    id: "creator-tee-pink",
    slug: "creator-tee-pink",
    name: "Creator Tee — Pink (CMIYGL)",
    code: "N°04",
    drop: "drop-02",
    dropLabel: "Drop 02 · Heated Drop",
    category: "tees",
    price: "Rs. 799.00",
    originalPrice: "Rs. 1,199.00",
    img: creatorPinkFront,
    imgBack: creatorPinkBack,
    primaryImageLabel: "Front",
    altImageLabel: "Back",
    ratio: "aspect-[3/4]",
    description:
      "A heavyweight 240 GSM pink tee carrying the bold, sun-drenched spirit of Call Me If You Get Lost. Tailored in an oversized streetwear silhouette with dropped shoulders and a heavy ribbed collar.",
    details: [
      "Drop 02 · Heated Drop",
      "Oversized boxy fit — dropped shoulders, relaxed chest",
      "Back: typography inspired by Tyler, the Creator's CMIYGL era",
      "Left-sleeve: signature Yeoubi 01 label in contrast white",
      "Internal: printed care label, zero skin friction",
    ],
    fabric: "100% Super-Combed Ring-Spun Cotton · 240 GSM Heavyweight Terry Jersey",
    designAndFeel:
      "Substantial, dense hand-feel with a clean brushed drape. Pre-shrunk and bio-washed for ultimate softness.",
    quality: "240 GSM heavyweight cotton. Double-needle stitch across hem, neck and cuff seams.",
    gsm: 240,
    fit: "Oversized Streetwear Fit. Dropped shoulders, wide chest, slightly cropped hem.",
    washCare: [
      "Machine wash cold (30°C or below), gentle cycle",
      "Wash inside out with similar darks",
      "Dry in shade, lay flat — do not tumble dry",
      "Warm iron on reverse only — never iron directly over prints",
    ],
    availableSizes: ["XS", "S", "M", "L", "XL", "2XL"],
    stock: { XS: 4, S: 8, M: 12, L: 9, XL: 6, "2XL": 2 },
    status: "live",
    isUnisex: true,
    featured: true,
    tags: ["Drop 02", "Tee", "Heavyweight", "Oversized"],
    wearItWith: ["algae-scarf", "orbit-earcuffs", "solstice-waist-chain"],
  },
  {
    id: "creator-tee-blue",
    slug: "creator-tee-blue",
    name: "Creator Tee — Sky Blue",
    code: "N°05",
    drop: "drop-02",
    dropLabel: "Drop 02 · Heated Drop",
    category: "tees",
    price: "Rs. 799.00",
    originalPrice: "Rs. 1,199.00",
    img: creatorBlueFront,
    imgBack: creatorBlueBack,
    primaryImageLabel: "Front",
    altImageLabel: "Back",
    ratio: "aspect-[3/4]",
    description:
      "A calming yet striking sky-blue 240 GSM tee. Part of Drop 02's dialogue between cold industrial aesthetics and muted atmospheric tones.",
    details: [
      "Drop 02 · Heated Drop",
      "Oversized boxy fit — dropped shoulders, relaxed chest",
      "High-density discharge screen print across front and back",
      "Reinforced 1x1 ribbed collar that keeps its shape wash after wash",
    ],
    fabric: "100% Super-Combed Ring-Spun Cotton · 240 GSM Heavyweight Terry Jersey",
    gsm: 240,
    fit: "Oversized Streetwear Fit. Cut wide for effortless movement.",
    washCare: [
      "Machine wash cold (30°C), gentle cycle",
      "Wash inside out",
      "Dry in shade, lay flat",
      "Do not bleach or dry clean",
    ],
    availableSizes: ["XS", "S", "M", "L", "XL", "2XL"],
    stock: { XS: 3, S: 6, M: 10, L: 8, XL: 4, "2XL": 1 },
    status: "live",
    isUnisex: true,
    featured: true,
    tags: ["Drop 02", "Tee", "Heavyweight", "Oversized"],
    wearItWith: ["brotherhood-scarf", "vangrove-ring", "vesper-chain"],
  },
  {
    id: "playboi-tee-white",
    slug: "playboi-tee-white",
    name: "Playboi Tee — White (I AM MUSIC)",
    code: "N°06",
    drop: "drop-02",
    dropLabel: "Drop 02 · Heated Drop",
    category: "tees",
    price: "Rs. 799.00",
    originalPrice: "Rs. 1,199.00",
    img: playboiWhiteFront,
    imgBack: playboiWhiteBack,
    primaryImageLabel: "Front",
    altImageLabel: "Back",
    ratio: "aspect-[3/4]",
    description:
      "Raw monochromatic tribute to modern hip-hop culture. Stark optic white 240 GSM cotton adorned with razor-sharp black screen graphics.",
    details: [
      "Drop 02 · Heated Drop",
      "Oversized cut with drop shoulder geometry",
      "High-contrast black graphic hit on optic white cotton",
      "Internal comfort collar band",
    ],
    fabric: "100% Super-Combed Ring-Spun Cotton · 240 GSM Heavyweight Terry Jersey",
    gsm: 240,
    fit: "Oversized Fit. Wide body with substantial boxy drape.",
    washCare: [
      "Machine wash cold, inside out",
      "Do not use chlorine bleach",
      "Line dry in shade",
      "Iron inside-out on medium heat",
    ],
    availableSizes: ["XS", "S", "M", "L", "XL", "2XL"],
    stock: { XS: 5, S: 10, M: 14, L: 11, XL: 7, "2XL": 3 },
    status: "live",
    isUnisex: true,
    featured: true,
    tags: ["Drop 02", "Tee", "Heavyweight"],
    colorways: [
      { label: "White", slug: "playboi-tee-white", swatch: "#f4f4f0" },
      { label: "Black", slug: "playboi-tee-black", swatch: "#141414" },
    ],
    wearItWith: ["bloodline-chain", "nova-ring", "spiked-cross-waist-charm"],
  },
  {
    id: "playboi-tee-black",
    slug: "playboi-tee-black",
    name: "Playboi Tee — Black (I AM MUSIC)",
    code: "N°06B",
    drop: "drop-02",
    dropLabel: "Drop 02 · Heated Drop",
    category: "tees",
    price: "Rs. 799.00",
    originalPrice: "Rs. 1,199.00",
    img: playboiBlackFront,
    imgBack: playboiBlackBack,
    primaryImageLabel: "Front",
    altImageLabel: "Back",
    imageClass: "drop-shadow-[0_0_16px_rgba(255,255,255,0.09)]",
    imageClassBack: "drop-shadow-[0_0_16px_rgba(255,255,255,0.09)]",
    ratio: "aspect-[3/4]",
    description:
      "Jet-black edition of our Playboi Tee. 240 GSM heavyweight combed cotton printed with stark white I AM MUSIC typography up front and monochrome Carti silhouette across the back.",
    details: [
      "Drop 02 · Heated Drop",
      "Oversized cut with drop shoulder geometry",
      "High-contrast crisp white graphic hits on jet-black cotton",
      "Internal comfort collar band",
    ],
    fabric: "100% Super-Combed Ring-Spun Cotton · 240 GSM Heavyweight Terry Jersey",
    gsm: 240,
    fit: "Oversized Fit. Wide body with substantial boxy drape.",
    washCare: [
      "Machine wash cold, inside out",
      "Wash with similar darks",
      "Line dry in shade",
      "Iron inside-out on reverse only",
    ],
    availableSizes: ["XS", "S", "M", "L", "XL", "2XL"],
    stock: { XS: 4, S: 9, M: 13, L: 10, XL: 6, "2XL": 2 },
    status: "live",
    isUnisex: true,
    featured: true,
    tags: ["Drop 02", "Tee", "Heavyweight"],
    colorways: [
      { label: "White", slug: "playboi-tee-white", swatch: "#f4f4f0" },
      { label: "Black", slug: "playboi-tee-black", swatch: "#141414" },
    ],
    wearItWith: ["bloodline-chain", "nova-ring", "spiked-cross-waist-charm"],
  },
  {
    id: "boring-baby-tee-butter",
    slug: "boring-baby-tee-butter",
    name: "Boring Baby Tee — Butter Cream",
    code: "N°07",
    drop: "drop-02",
    dropLabel: "Drop 02 · Heated Drop",
    category: "tees",
    price: "Rs. 799.00",
    originalPrice: "Rs. 1,199.00",
    img: playboiButterFront,
    imgBack: playboiButterBack,
    primaryImageLabel: "Front",
    altImageLabel: "Back",
    ratio: "aspect-[3/4]",
    description:
      "Warm butter cream heavyweight jersey. Minimalist understated front graphic, substantial structure that looks sharp layered or worn solo.",
    details: [
      "Drop 02 · Heated Drop",
      "Warm butter-cream hue",
      "Custom dyed and silicone softened for a buttery hand-feel",
      "Signature Yeoubi hem tag",
    ],
    fabric: "100% Super-Combed Cotton · 240 GSM Heavyweight Terry Jersey",
    gsm: 240,
    fit: "Oversized Streetwear Fit. Relaxed and roomy throughout.",
    washCare: ["Cold machine wash", "Wash with like colours", "Dry in shade", "Warm iron on reverse"],
    availableSizes: ["XS", "S", "M", "L", "XL", "2XL"],
    stock: { XS: 2, S: 5, M: 8, L: 6, XL: 3, "2XL": 0 },
    status: "live",
    isUnisex: true,
    tags: ["Drop 02", "Tee"],
    wearItWith: ["leopard-rosette-scarf", "relic-bloom-waist-chain"],
  },

  // ==========================================
  // DROP 01 (ORIGINALS) — TEES (Rs. 799 - Rs. 899)
  // ==========================================
  {
    id: "signature-tee-art-galleries",
    slug: "signature-tee-art-galleries",
    name: "Signature Tee — Art Galleries",
    code: "N°01",
    drop: "drop-01",
    dropLabel: "Yeoubi Originals · Drop 01",
    category: "tees",
    price: "Rs. 899.00",
    originalPrice: "Rs. 1,299.00",
    img: artGalleriesFront,
    imgBack: artGalleriesBack,
    primaryImageLabel: "Front",
    altImageLabel: "Back",
    ratio: "aspect-[3/4]",
    description:
      "The piece that defined Yeoubi. Heavyweight 240 GSM boxy cut with an oil-washed vintage drape and art-gallery archival graphic text.",
    details: [
      "Yeoubi Originals · Drop 01",
      "Signature boxy silhouette (classic proportions)",
      "Screen printed with archival water-based ink",
      "Pre-shrunk vintage wash finish",
    ],
    fabric: "100% Ring-Spun Combed Cotton · 240 GSM",
    gsm: 240,
    fit: "Signature Boxy Fit — tailored width, standard length, square shoulders.",
    washCare: [
      "Machine wash cold (30°C)",
      "Wash inside out",
      "Tumble dry low or dry flat in shade",
      "Cool iron inside out",
    ],
    availableSizes: ["XS", "S", "M", "L", "XL"],
    stock: { XS: 1, S: 4, M: 7, L: 5, XL: 2 },
    status: "live",
    isUnisex: true,
    featured: true,
    tags: ["Originals", "Tee", "Archival"],
    wearItWith: ["brotherhood-scarf", "vangrove-ring", "vesper-chain"],
  },
  {
    id: "yeoubi-ringer-tee",
    slug: "yeoubi-ringer-tee",
    name: "Yeoubi Ringer Tee",
    code: "N°02",
    drop: "drop-01",
    dropLabel: "Yeoubi Originals · Drop 01",
    category: "tees",
    price: "Rs. 799.00",
    originalPrice: "Rs. 999.00",
    img: ringerFront,
    imgBack: ringerBack,
    primaryImageLabel: "Front",
    altImageLabel: "Back",
    ratio: "aspect-[3/4]",
    description:
      "Subtle retro collar and sleeve trim with modern boxy streetwear dimensions. Built from dense 240 GSM combed jersey.",
    details: [
      "Yeoubi Originals · Drop 01",
      "Contrast ribbed collar and sleeve binding",
      "Chest embroidery with tonal Yeoubi hangul detail",
      "Reinforced flatlock side seams",
    ],
    fabric: "100% Combed Cotton · 240 GSM",
    gsm: 240,
    fit: "Signature Boxy Fit. Structured shoulders.",
    washCare: ["Machine wash cold", "Do not wring", "Line dry in shade", "Warm iron"],
    availableSizes: ["XS", "S", "M", "L", "XL"],
    stock: { XS: 3, S: 6, M: 8, L: 4, XL: 1 },
    status: "live",
    isUnisex: true,
    tags: ["Originals", "Ringer", "Tee"],
    wearItWith: ["stardust-ring", "solstice-waist-chain"],
  },
  {
    id: "archive-project-tee",
    slug: "archive-project-tee",
    name: "Archive Project Tee",
    code: "N°03",
    drop: "drop-01",
    dropLabel: "Yeoubi Originals · Drop 01",
    category: "tees",
    price: "Rs. 899.00",
    originalPrice: "Rs. 1,199.00",
    img: archiveFront,
    imgBack: archiveBack,
    primaryImageLabel: "Front",
    altImageLabel: "Back",
    ratio: "aspect-[3/4]",
    description:
      "Archival study into typography and brutalist garment geometry. Detailed tech spec print on the reverse.",
    details: [
      "Yeoubi Originals · Drop 01",
      "Spec sheet typographic graphic on back",
      "Thick 1.25\" rib neckband",
      "Hand-finished garment seams",
    ],
    fabric: "100% Ring-Spun Cotton · 240 GSM",
    gsm: 240,
    fit: "Boxy Streetwear Fit.",
    washCare: ["Cold machine wash", "Gentle spin", "Dry flat", "Do not iron print"],
    availableSizes: ["XS", "S", "M", "L", "XL"],
    stock: { XS: 2, S: 3, M: 5, L: 4, XL: 2 },
    status: "live",
    isUnisex: true,
    tags: ["Originals", "Archive", "Tee"],
    wearItWith: ["chrome-fang-earcuffs", "spiked-cross-waist-charm"],
  },

  // ==========================================
  // DROP 02 — SATIN SCARVES (Rs. 249 / Rs. 299)
  // ==========================================
  {
    id: "brotherhood-scarf",
    slug: "brotherhood-scarf",
    name: "Brotherhood Scarf",
    code: "N°08",
    drop: "drop-02",
    dropLabel: "Drop 02 · Heated Drop",
    category: "scarves",
    price: "Rs. 249.00",
    originalPrice: "Rs. 599.00",
    img: brotherhoodScarf,
    imgBack: brotherhoodScarf,
    primaryImageLabel: "Full View",
    altImageLabel: "Detail View",
    ratio: "aspect-[3/4]",
    description:
      "Poly-woven satin square scarf printed with high-resolution brotherhood iconography. Fluid, radiant drape that catches light like water.",
    details: [
      "Drop 02 · Heated Drop",
      "Two versatile sizes: 55×55 cm (bandana) & 80×80 cm (draped shawl)",
      "Silky soft poly-woven satin with baby-hem rolled edges",
      "Anti-fray reinforced edge stitching",
    ],
    fabric: "100% Poly-Woven Satin · High Sheen Liquid Finish",
    fit: "Square cut. Available in 55×55 cm or 80×80 cm.",
    washCare: [
      "Hand wash cold with gentle silk-friendly detergent",
      "Do not twist or wring",
      "Roll in towel to remove excess moisture and dry flat in shade",
      "Steam gently or cool iron on reverse",
    ],
    availableSizes: ["55×55 cm", "80×80 cm"],
    stock: { "55×55 cm": 18, "80×80 cm": 14 },
    status: "live",
    isUnisex: true,
    featured: true,
    tags: ["Drop 02", "Satin", "Scarf", "Bandana"],
    wearItWith: ["creator-tee-pink", "vesper-chain", "orbit-earcuffs"],
  },
  {
    id: "algae-scarf",
    slug: "algae-scarf",
    name: "Algae Scarf",
    code: "N°09",
    drop: "drop-02",
    dropLabel: "Drop 02 · Heated Drop",
    category: "scarves",
    price: "Rs. 249.00",
    originalPrice: "Rs. 599.00",
    img: algaeScarf,
    imgBack: algaeScarf,
    primaryImageLabel: "Full View",
    altImageLabel: "Detail View",
    ratio: "aspect-[3/4]",
    description:
      "Deep organic emerald and algae greens rendered in high-definition satin lustre. Designed to wrap around neck, head, or attach to trouser loops.",
    details: [
      "Drop 02 · Heated Drop",
      "Poly-woven satin with subtle cool green gradients",
      "Rolled edge construction",
      "Multi-wear: bandana, head-tie, neck scarf or belt loop sash",
    ],
    fabric: "100% High-Grade Poly-Woven Satin",
    fit: "Square. 55×55 cm or 80×80 cm.",
    washCare: ["Hand wash in cold water", "Do not tumble dry", "Cool iron on reverse"],
    availableSizes: ["55×55 cm", "80×80 cm"],
    stock: { "55×55 cm": 12, "80×80 cm": 9 },
    status: "live",
    isUnisex: true,
    tags: ["Drop 02", "Satin", "Scarf"],
    wearItWith: ["creator-tee-blue", "solstice-waist-chain"],
  },
  {
    id: "raining-cats-and-dogs-scarf",
    slug: "raining-cats-and-dogs-scarf",
    name: "Raining Cats and Dogs Scarf",
    code: "N°10",
    drop: "drop-02",
    dropLabel: "Drop 02 · Heated Drop",
    category: "scarves",
    price: "Rs. 249.00",
    originalPrice: "Rs. 599.00",
    img: rainingCatsScarf,
    imgBack: rainingCatsScarf,
    primaryImageLabel: "Full View",
    altImageLabel: "Detail View",
    ratio: "aspect-[3/4]",
    description:
      "Surreal monsoon imagery tied directly to the Yeoubi (여우비 - sunshower) heritage. Rich dark tones with whimsical rain-soaked illustrations.",
    details: [
      "Drop 02 · Heated Drop",
      "Exclusive sunshower rain iconography",
      "Liquid-like light reflection on movement",
      "Precision finished hem",
    ],
    fabric: "100% Poly-Woven Satin",
    fit: "Square. 55×55 cm or 80×80 cm.",
    washCare: ["Hand wash cold", "Dry flat in shade", "Cool iron on back"],
    availableSizes: ["55×55 cm", "80×80 cm"],
    stock: { "55×55 cm": 15, "80×80 cm": 11 },
    status: "live",
    isUnisex: true,
    tags: ["Drop 02", "Satin", "Scarf"],
    wearItWith: ["playboi-tee-white", "skull-lock-waist-charm"],
  },
  {
    id: "leopard-rosette-scarf",
    slug: "leopard-rosette-scarf",
    name: "Leopard Rosette Scarf",
    code: "N°11",
    drop: "drop-02",
    dropLabel: "Drop 02 · Heated Drop",
    category: "scarves",
    price: "Rs. 249.00",
    originalPrice: "Rs. 599.00",
    img: leopardRosetteScarf,
    imgBack: leopardRosetteScarf,
    primaryImageLabel: "Full View",
    altImageLabel: "Detail View",
    ratio: "aspect-[3/4]",
    description:
      "Gothic-tinted leopard rosette pattern. Subdued dark amber and noir tones printed on featherlight poly-woven satin.",
    details: [
      "Drop 02 · Heated Drop",
      "Subtle noir animal print with Yeoubi logo subtly concealed in rosette dots",
      "Supple hand-feel",
      "Rolled edge hems",
    ],
    fabric: "100% Poly-Woven Satin",
    fit: "Square. 55×55 cm or 80×80 cm.",
    washCare: ["Gentle hand wash cold", "Do not wring", "Line dry in shade", "Cool iron on reverse"],
    availableSizes: ["55×55 cm", "80×80 cm"],
    stock: { "55×55 cm": 8, "80×80 cm": 6 },
    status: "live",
    isUnisex: true,
    tags: ["Drop 02", "Satin", "Scarf"],
    wearItWith: ["boring-baby-tee-butter", "skull-lock-waist-charm"],
  },

  // =========================================================================
  // DROP 03 — ACCESSORIES (N°12 – N°26)
  // Seeded dummy products across all 6 subcategories with dual images,
  // typed variants, and placeholder spec sheets.
  // =========================================================================

  // --- SUB-CATEGORY 1: EAR CUFFS ---
  {
    id: "orbit-earcuffs",
    slug: "orbit-earcuffs",
    name: "Orbit Earcuffs",
    code: "N°28",
    drop: "drop-03",
    dropLabel: "Drop 03 · Accessories",
    category: "accessories",
    subCategory: "ear-cuffs",
    price: "Rs. 599.00",
    originalPrice: "Rs. 899.00",
    img: orbitCuffFront,
    imgBack: orbitCuffFront,
    images: [orbitCuffFront],
    imageLabels: ["Studio"],
    imageClass: "mix-blend-lighten",
    imageClassBack: "mix-blend-lighten",
    primaryImageLabel: "Studio",
    altImageLabel: "Studio",
    ratio: "aspect-[3/4]",
    description:
      "An architectural four-fang helix ear cuff linked by a draped fine chain to a sculpted geometric lobe stud. Frames the entire ear silhouette in liquid chrome.",
    details: [
      "Drop 03 · Accessories",
      "Curved four-prong ear cuff connected via fine link drape chain",
      "Matching geometric post-back lobe stud included on assembly",
      "Mirror-polished liquid chrome finish with dark beveled edges",
    ],
    material: "Cast Silver-Toned Alloy",
    finish: "Liquid Chrome High Polish",
    fit: "Single earcuff assembly (one-size helix contour clip + post stud).",
    washCare: ["Waterproof", "Wipe clean with dry microfiber cloth", "Store flat in pouch"],
    availableSizes: ["Single Piece"],
    stock: { "Single Piece": 20 },
    status: "coming-soon",
    isUnisex: true,
    featured: true,
    tags: ["Drop 03", "Ear Cuff", "Chain Stud", "Hardware"],
    wearItWith: ["vesper-chain", "nova-ring", "playboi-tee-black"],
    variantSpec: {
      type: "pair_option",
      label: "Edition",
      options: [{ id: "Single Piece", label: "Single Earcuff", inStock: true }],
    },
  },
  {
    id: "chrome-fang-earcuffs",
    slug: "chrome-fang-earcuffs",
    name: "Chrome Fang Earcuffs",
    code: "N°29",
    drop: "drop-03",
    dropLabel: "Drop 03 · Accessories",
    category: "accessories",
    subCategory: "ear-cuffs",
    price: "Rs. 599.00",
    originalPrice: "Rs. 899.00",
    img: chromeFangEarCuffFront,
    imgBack: chromeFangEarCuffFront,
    images: [chromeFangEarCuffFront],
    imageLabels: ["Studio"],
    imageClass: "mix-blend-lighten",
    imageClassBack: "mix-blend-lighten",
    primaryImageLabel: "Studio",
    altImageLabel: "Studio",
    ratio: "aspect-[3/4]",
    description:
      "An articulated liquid-chrome over-ear hook cuff anchored by a sculpted crescent collar and suspended razor-curved fang drop. Zero piercing required — wraps over the ear arch with kinetic movement.",
    details: [
      "Drop 03 · Accessories",
      "Ergonomic over-the-ear wire hook requiring zero piercings",
      "Swinging articulated tapered fang drop linked by welded jump ring",
      "Mirror-polished liquid chrome finish",
    ],
    material: "Cast Silver-Toned Alloy",
    finish: "Liquid Chrome High Polish",
    fit: "Single earcuff (one-size malleable over-ear wire hook).",
    washCare: ["Waterproof", "Wipe clean with dry microfiber cloth", "Store flat in pouch"],
    availableSizes: ["Single Piece"],
    stock: { "Single Piece": 20 },
    status: "coming-soon",
    isUnisex: true,
    featured: true,
    tags: ["Drop 03", "Ear Cuff", "Fang", "Hardware"],
    wearItWith: ["bloodline-chain", "stardust-ring", "playboi-tee-black"],
    variantSpec: {
      type: "pair_option",
      label: "Edition",
      options: [{ id: "Single Piece", label: "Single Earcuff", inStock: true }],
    },
  },

  // --- SUB-CATEGORY 2: WAIST CHAINS ---
  {
    id: "solstice-waist-chain",
    slug: "solstice-waist-chain",
    name: "Solstice Waist Chain",
    code: "N°30",
    drop: "drop-03",
    dropLabel: "Drop 03 · Accessories",
    category: "accessories",
    subCategory: "waist-chains",
    price: "Rs. 999.00",
    originalPrice: "Rs. 1,499.00",
    img: solsticeWaistChainAlt,
    imgBack: solsticeWaistChainFront,
    images: [solsticeWaistChainAlt, solsticeWaistChainFront],
    imageLabels: ["Medallion Detail", "Full Belt"],
    imageClass: "mix-blend-lighten",
    imageClassBack: "mix-blend-lighten",
    primaryImageLabel: "Medallion Detail",
    altImageLabel: "Full Belt",
    ratio: "aspect-[3/4]",
    description:
      "Ten intricately sculpted sunburst mandala discs linked end-to-end by twin oval silver rings and fine adjustable waist strap chains. Crafted for low-slung denim styling or draped outerwear.",
    details: [
      "Drop 03 · Accessories",
      "Ten embossed beaded mandala medallion discs across the waist span",
      "Dual oval-ring articulated link construction for fluid movement",
      "Adjustable fine-link end chains with lobster clasp closure",
    ],
    material: "Cast Antiqued Silver-Toned Alloy",
    finish: "Antiqued Filigree Silver & Dark Patina",
    fit: "One size — chain dimensions are specific to this design (exact length specs updating soon).",
    washCare: ["Waterproof", "Wipe clean with dry microfiber cloth", "Store flat in pouch"],
    availableSizes: ["One Size"],
    stock: { "One Size": 25 },
    status: "coming-soon",
    isUnisex: true,
    featured: true,
    tags: ["Drop 03", "Waist Chain", "Medallion", "Filigree"],
    wearItWith: ["vesper-chain", "orbit-earcuffs", "playboi-tee-black"],
    variantSpec: {
      type: "length",
      label: "Size",
      options: [{ id: "One Size", label: "One Size", inStock: true }],
    },
  },
  {
    id: "relic-bloom-waist-chain",
    slug: "relic-bloom-waist-chain",
    name: "Relic Bloom Waist Chain",
    code: "N°31",
    drop: "drop-03",
    dropLabel: "Drop 03 · Accessories",
    category: "accessories",
    subCategory: "waist-chains",
    price: "Rs. 999.00",
    originalPrice: "Rs. 1,499.00",
    img: relicBloomWaistChainFront,
    imgBack: relicBloomWaistChainAlt,
    images: [relicBloomWaistChainFront, relicBloomWaistChainAlt],
    imageLabels: ["Medallion Detail", "Full Belt"],
    imageClass: "mix-blend-lighten",
    imageClassBack: "mix-blend-lighten",
    primaryImageLabel: "Medallion Detail",
    altImageLabel: "Full Belt",
    ratio: "aspect-[3/4]",
    description:
      "Alternating ornate botanical sunburst medallions and sculpted eight-petal filigree rosettes joined by dual oval rings with tapered link end chains. Built to sit over raw denim, cargo silhouettes, or draped tailoring.",
    details: [
      "Drop 03 · Accessories",
      "Three sunburst filigree medallions interleaved with floral rosette links",
      "Twin articulated oval jump rings between every floral link",
      "Adjustable twin-strand waist chain extenders with clasp",
    ],
    material: "Cast Antiqued Silver-Toned Alloy",
    finish: "Antiqued Filigree Silver & Oxidized Relief",
    fit: "One size — chain dimensions are specific to this design (exact length specs updating soon).",
    washCare: ["Waterproof", "Wipe clean with dry microfiber cloth", "Store flat in pouch"],
    availableSizes: ["One Size"],
    stock: { "One Size": 25 },
    status: "coming-soon",
    isUnisex: true,
    featured: true,
    tags: ["Drop 03", "Waist Chain", "Floral Relic", "Filigree"],
    wearItWith: ["solstice-waist-chain", "vangrove-ring", "playboi-tee-black"],
    variantSpec: {
      type: "length",
      label: "Size",
      options: [{ id: "One Size", label: "One Size", inStock: true }],
    },
  },

  // --- SUB-CATEGORY 4: WAIST CHARMS ---
  {
    id: "spiked-cross-waist-charm",
    slug: "spiked-cross-waist-charm",
    name: "Spiked Cross Waist Charm",
    code: "N°18",
    drop: "drop-03",
    dropLabel: "Drop 03 · Accessories",
    category: "accessories",
    subCategory: "waist-charms",
    price: "Rs. 499.00",
    originalPrice: "Rs. 799.00",
    img: spikedCrossWaistCharmFront,
    imgBack: spikedCrossWaistCharmAlt,
    primaryImageLabel: "Macro",
    altImageLabel: "On Denim",
    ratio: "aspect-[3/4]",
    description:
      "An elongated spiked cross with an integrated heavy-duty carabiner designed specifically to hang from denim belt loops and trouser pockets.",
    details: [
      "Drop 03 · Accessories",
      "High-tension snap carabiner gate",
      "Spiked Gothic cross motif with subtle hangul monogram",
      "Heavy weighted feel",
    ],
    material: "Cast Silver-Toned Alloy",
    finish: "Mirror Polish Liquid Silver",
    fit: "Total drop length: 110mm.",
    washCare: ["Wipe clean with cloth", "Do not expose to corrosive chemicals"],
    availableSizes: ["One Size"],
    stock: { "One Size": 28 },
    status: "coming-soon",
    isUnisex: true,
    featured: true,
    tags: ["Drop 03", "Waist Charm", "Carabiner"],
    wearItWith: ["solstice-waist-chain", "creator-tee-pink"],
  },
  {
    id: "skull-lock-waist-charm",
    slug: "skull-lock-waist-charm",
    name: "Heavy Lock Waist Charm",
    code: "N°19",
    drop: "drop-03",
    dropLabel: "Drop 03 · Accessories",
    category: "accessories",
    subCategory: "waist-charms",
    price: "Rs. 549.00",
    originalPrice: "Rs. 849.00",
    img: skullLockWaistCharmFront,
    imgBack: skullLockWaistCharmAlt,
    primaryImageLabel: "Macro",
    altImageLabel: "On Denim",
    ratio: "aspect-[3/4]",
    description:
      "A working miniature padlock charm with an embossed skull-plate graphic, tethered by a short 3-inch chunky link chain to a belt clasp.",
    details: [
      "Drop 03 · Accessories",
      "Functioning mini spring-loaded padlock mechanism",
      "Includes key charm pendant on secondary loop",
      "Industrial trouser hardware",
    ],
    material: "Antiqued Brass & Cast Alloy",
    finish: "Industrial Antiqued Metal",
    fit: "Total length: 135mm.",
    washCare: ["Store dry", "Wipe clean after use"],
    availableSizes: ["One Size"],
    stock: { "One Size": 18 },
    status: "coming-soon",
    isUnisex: true,
    tags: ["Drop 03", "Waist Charm"],
    wearItWith: ["relic-bloom-waist-chain", "playboi-tee-white"],
  },

  // --- SUB-CATEGORY 5: NECKLACES & CHAINS ---
  {
    id: "vesper-chain",
    slug: "vesper-chain",
    name: "Vesper Chain",
    code: "N°26",
    drop: "drop-03",
    dropLabel: "Drop 03 · Accessories",
    category: "accessories",
    subCategory: "necklaces",
    price: "Rs. 1,199.00",
    originalPrice: "Rs. 1,699.00",
    img: vesperChainFront,
    imgBack: vesperChainAlt,
    images: [vesperChainFront, vesperChainAlt, vesperChainDetail],
    imageLabels: ["Full Chain", "Heart Crest", "Flame Link"],
    imageClass: "mix-blend-lighten",
    imageClassBack: "mix-blend-lighten",
    primaryImageLabel: "Full Chain",
    altImageLabel: "Heart Crest",
    ratio: "aspect-[3/4]",
    description:
      "A sculpted cyber-gothic neckpiece featuring twin tribal flame wings flowing into an asymmetrical thorn-heart crest and suspended four-point star. Hung on a heavyweight rolo link chain.",
    details: [
      "Drop 03 · Accessories",
      "Tribal flame-wing centerpiece framing an open thorn heart & four-point star",
      "Articulated heavyweight rolo link neck chain with polished jump rings",
      "Mirror-polished liquid chrome finish with dark recessed shadow relief",
    ],
    material: "Cast Silver-Toned Alloy",
    finish: "Mirror Polish Liquid Chrome",
    fit: "Fixed standard one-size neckpiece length.",
    washCare: ["Waterproof", "Wipe clean with dry microfiber cloth", "Store flat in pouch"],
    availableSizes: ["One Size"],
    stock: { "One Size": 25 },
    status: "coming-soon",
    isUnisex: true,
    featured: true,
    tags: ["Drop 03", "Neckpiece", "Chain", "Tribal Chrome"],
    wearItWith: ["playboi-tee-black", "nova-ring", "orbit-earcuffs"],
    variantSpec: {
      type: "length",
      label: "Size",
      options: [{ id: "One Size", label: "One Size", inStock: true }],
    },
  },
  {
    id: "bloodline-chain",
    slug: "bloodline-chain",
    name: "Bloodline Chain",
    code: "N°27",
    drop: "drop-03",
    dropLabel: "Drop 03 · Accessories",
    category: "accessories",
    subCategory: "necklaces",
    price: "Rs. 1,299.00",
    originalPrice: "Rs. 1,899.00",
    img: bloodlineChainFront,
    imgBack: bloodlineChainAlt,
    images: [bloodlineChainFront, bloodlineChainAlt, bloodlineChainDetail],
    imageLabels: ["Full Chain", "Crimson Heart", "Skeletal Claw"],
    imageClass: "mix-blend-lighten",
    imageClassBack: "mix-blend-lighten",
    primaryImageLabel: "Full Chain",
    altImageLabel: "Crimson Heart",
    ratio: "aspect-[3/4]",
    description:
      "An articulated skeletal neckpiece featuring twin sculpted bone-claw arms cradling a translucent crimson heart centerpiece, complete with an asymmetric hanging bone hand along a heavyweight rolo link chain.",
    details: [
      "Drop 03 · Accessories",
      "Faceted crimson translucent heart framed in molten silver-toned tendrils",
      "Sculpted skeletal claw arms & hanging bone-hand charm detail",
      "Articulated textured ring joints on a heavyweight rolo link chain",
    ],
    material: "Cast Silver-Toned Alloy & Translucent Crimson Resin",
    finish: "Antiqued Silver Shadow & Deep Crimson",
    fit: "Fixed standard one-size neckpiece length.",
    washCare: ["Waterproof", "Wipe clean with dry microfiber cloth", "Store flat in pouch"],
    availableSizes: ["One Size"],
    stock: { "One Size": 25 },
    status: "coming-soon",
    isUnisex: true,
    featured: true,
    tags: ["Drop 03", "Neckpiece", "Chain", "Crimson Heart"],
    wearItWith: ["vesper-chain", "playboi-tee-black", "vangrove-ring"],
    variantSpec: {
      type: "length",
      label: "Size",
      options: [{ id: "One Size", label: "One Size", inStock: true }],
    },
  },

  // --- SUB-CATEGORY 6: RINGS ---
  {
    id: "vangrove-ring",
    slug: "vangrove-ring",
    name: "Vangrove Ring",
    code: "N°23",
    drop: "drop-03",
    dropLabel: "Drop 03 · Accessories",
    category: "accessories",
    subCategory: "rings",
    price: "Rs. 749.00",
    originalPrice: "Rs. 1,099.00",
    img: vangroveRingFront,
    imgBack: vangroveRingAlt,
    imageClass: "mix-blend-lighten",
    primaryImageLabel: "3/4",
    altImageLabel: "Front Band",
    ratio: "aspect-[3/4]",
    description:
      "An open-cuff silver band sculpted in relief with interlocking botanical scrollwork. Dark oxidized crevices frame the high-polish filigree vines over a distressed brushed interior.",
    details: [
      "Drop 03 · Accessories",
      "Relief-carved botanical vine filigree around the outer band",
      "Open-cuff silhouette with triple circular interior hallmark stamps",
      "Oxidized shadow recesses with bright brushed interior finish",
    ],
    material: "Cast Antiqued Metal Alloy",
    finish: "Antiqued Oxidized Crevices & Brushed Silver",
    fit: "Free Size — open adjustable cuff band that flexes gently to fit most fingers.",
    washCare: ["Waterproof", "Wipe with dry microfiber cloth"],
    availableSizes: ["Free Size"],
    stock: { "Free Size": 24 },
    status: "coming-soon",
    isUnisex: true,
    featured: true,
    tags: ["Drop 03", "Ring", "Scrollwork"],
    wearItWith: ["signature-tee-art-galleries", "vesper-chain"],
  },
  {
    id: "stardust-ring",
    slug: "stardust-ring",
    name: "Stardust Ring",
    code: "N°24",
    drop: "drop-03",
    dropLabel: "Drop 03 · Accessories",
    category: "accessories",
    subCategory: "rings",
    price: "Rs. 799.00",
    originalPrice: "Rs. 1,199.00",
    img: stardustRingFront,
    imgBack: stardustRingAlt,
    imageClass: "mix-blend-lighten",
    primaryImageLabel: "3/4",
    altImageLabel: "Front Band",
    ratio: "aspect-[3/4]",
    description:
      "An open-cuff silver statement ring crowned with a raised five-pointed star centerpiece over heavily textured, blackened orbital tracks and scattered metallic stardust accents.",
    details: [
      "Drop 03 · Accessories",
      "Sculpted 3D five-point star crest centered on a curved band",
      "Deeply textured ribbed channels with oxidized shadow contrast",
      "Open-cuff adjustable silhouette with smooth comfort-fit interior",
    ],
    material: "Cast Antiqued Metal Alloy",
    finish: "Polished Star Crest with Blackened Orbit Channels",
    fit: "Free Size — open adjustable cuff band that flexes gently to fit most fingers.",
    washCare: ["Waterproof", "Wipe clean with dry microfiber cloth"],
    availableSizes: ["Free Size"],
    stock: { "Free Size": 24 },
    status: "coming-soon",
    isUnisex: true,
    tags: ["Drop 03", "Ring", "Statement"],
    wearItWith: ["yeoubi-ringer-tee", "solstice-waist-chain"],
  },
  {
    id: "nova-ring",
    slug: "nova-ring",
    name: "Nova Ring",
    code: "N°25",
    drop: "drop-03",
    dropLabel: "Drop 03 · Accessories",
    category: "accessories",
    subCategory: "rings",
    price: "Rs. 699.00",
    originalPrice: "Rs. 999.00",
    img: novaRingFront,
    imgBack: novaRingAlt,
    imageClass: "mix-blend-lighten",
    primaryImageLabel: "Front",
    altImageLabel: "Top Cuff",
    ratio: "aspect-[3/4]",
    description:
      "An open-cuff architectural ring centered with a cross-axis starburst nova crest flanked by symmetrical winged filigree cut-outs over oxidized recessed shadow.",
    details: [
      "Drop 03 · Accessories",
      "Cross-axis starburst crest with bifurcated cyber-wing relief",
      "Deeply oxidized shadow recesses for sculpted metallic depth",
      "Open-cuff adjustable band with brushed silver interior",
    ],
    material: "Cast Antiqued Metal Alloy",
    finish: "Brushed Silver Crest with Oxidized Recesses",
    fit: "Free Size — open adjustable cuff band that flexes gently to fit most fingers.",
    washCare: ["Waterproof", "Wipe clean with dry microfiber cloth"],
    availableSizes: ["Free Size"],
    stock: { "Free Size": 24 },
    status: "coming-soon",
    isUnisex: true,
    tags: ["Drop 03", "Ring", "Starburst"],
    wearItWith: ["playboi-tee-white", "bloodline-chain"],
  },
];

/** Helper lookup functions */
export function getPieceBySlug(slug: string): Piece | undefined {
  return pieces.find((p) => p.slug === slug);
}

export function getPieceById(id: string): Piece | undefined {
  return pieces.find((p) => p.id === id);
}

export function getPiecesByCategory(category: PieceCategory): Piece[] {
  return pieces.filter((p) => p.category === category);
}

export function getPiecesBySubCategory(subCategory: AccessorySubCategory): Piece[] {
  return pieces.filter((p) => p.subCategory === subCategory);
}

export function getPiecesByDrop(drop: DropChapter): Piece[] {
  return pieces.filter((p) => p.drop === drop);
}

export function getFeaturedAccessories(): Piece[] {
  return pieces.filter((p) => p.category === "accessories" && p.featured);
}
