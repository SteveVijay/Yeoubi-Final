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

// Drop 03 Accessories — Cooling Glasses (Metal Juliet Series)
import blueMetalJuliet from "@/assets/accessories/blue-metal-juliet.webp";
import greyMetalJuliet from "@/assets/accessories/grey-metal-juliet.webp";
import pinkMetalJuliet from "@/assets/accessories/pink-metal-juliet.webp";
import redMetalJuliet from "@/assets/accessories/red-metal-juliet.webp";
import blackMetalJuliet from "@/assets/accessories/black-metal-juliet.webp";
import crimsonSerpentChain from "@/assets/accessories/crimson-serpent-chain.webp";
import crimsonSerpentChainAlt from "@/assets/accessories/crimson-serpent-chain-alt.webp";
import bronzeSerpentChain from "@/assets/accessories/bronze-serpent-chain.webp";
import bronzeSerpentChainAlt from "@/assets/accessories/bronze-serpent-chain-alt.webp";
import amberSerpentChain from "@/assets/accessories/amber-serpent-chain.webp";
import amberSerpentChainAlt from "@/assets/accessories/amber-serpent-chain-alt.webp";

const JULIET_COLORWAYS = [
  { label: "Blue", slug: "blue-metal-juliet", swatch: "#2563eb" },
  { label: "Grey", slug: "grey-metal-juliet", swatch: "#71717a" },
  { label: "Pink", slug: "pink-metal-juliet", swatch: "#ec4899" },
  { label: "Red", slug: "red-metal-juliet", swatch: "#dc2626" },
  { label: "Black", slug: "black-metal-juliet", swatch: "#171717" },
];

const SERPENT_COLORWAYS = [
  { label: "Crimson", slug: "crimson-serpent-chain", swatch: "#b91c1c" },
  { label: "Bronze", slug: "bronze-serpent-chain", swatch: "#926239" },
  { label: "Amber", slug: "amber-serpent-chain", swatch: "#c2852b" },
];

/** Available sizes across apparel pieces. */
export const SIZES = ["XS", "S", "M", "L", "XL", "2XL"] as const;
export type Size = (typeof SIZES)[number];

export const SCARF_SIZES = ["55×55 cm", "80×80 cm"] as const;
export type ScarfSize = (typeof SCARF_SIZES)[number];

export type PieceCategory = "tees" | "scarves" | "accessories";
export type AccessorySubCategory =
  | "cooling-glasses"
  | "chains"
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
    wearItWith: ["boring-baby-tee-butter", "blue-metal-juliet"],
  },

  // =========================================================================
  // DROP 03 — ACCESSORIES: COOLING GLASSES & SERPENT CHAINS (N°12 – N°19)
  // Interleaved ordering across eyewear & chains.
  // =========================================================================
  {
    id: "blue-metal-juliet",
    slug: "blue-metal-juliet",
    name: "Blue Metal Juliet",
    code: "N°12",
    drop: "drop-03",
    dropLabel: "Drop 03 · Accessories",
    category: "accessories",
    subCategory: "cooling-glasses",
    price: "Rs. 999.00",
    originalPrice: "Rs. 1,499.00",
    img: blueMetalJuliet,
    imgBack: blueMetalJuliet,
    images: [blueMetalJuliet],
    imageLabels: ["Studio"],
    imageClass: "mix-blend-lighten",
    imageClassBack: "mix-blend-lighten",
    primaryImageLabel: "Studio",
    altImageLabel: "Studio",
    ratio: "aspect-[3/4]",
    description:
      "Brushed silver alloy wraparound frame paired with high-contrast ice blue mirror lenses and sculpted black temple socks.",
    details: [
      "Drop 03 · Accessories",
      "Sculpted liquid-metal wrap frame architecture",
      "Ice Blue mirror tint UV400 polycarbonate lenses",
      "Non-slip black silicone temple socks & contoured nose bridge",
    ],
    material: "Cast Metal Alloy Frame · UV400 Polarized Tint Lens",
    finish: "Brushed Silver Frame · Ice Blue Mirror Lens",
    fit: "One Size — universal ergonomic wrap fit.",
    washCare: ["Clean lenses gently with included microfiber cloth", "Store in hard pouch"],
    availableSizes: ["One Size"],
    stock: { "One Size": 20 },
    status: "coming-soon",
    isUnisex: true,
    featured: true,
    tags: ["Drop 03", "Cooling Glasses", "Metal Juliet", "Eyewear"],
    wearItWith: ["crimson-serpent-chain", "creator-tee-blue", "playboi-tee-white"],
    colorways: JULIET_COLORWAYS,
  },
  {
    id: "crimson-serpent-chain",
    slug: "crimson-serpent-chain",
    name: "Crimson Serpent Chain",
    code: "N°13",
    drop: "drop-03",
    dropLabel: "Drop 03 · Accessories",
    category: "accessories",
    subCategory: "chains",
    price: "Rs. 899.00",
    originalPrice: "Rs. 1,299.00",
    img: crimsonSerpentChain,
    imgBack: crimsonSerpentChainAlt,
    images: [crimsonSerpentChain, crimsonSerpentChainAlt],
    imageLabels: ["Collar View", "Coiled View"],
    imageClass: "mix-blend-lighten",
    imageClassBack: "mix-blend-lighten",
    primaryImageLabel: "Collar View",
    altImageLabel: "Coiled View",
    ratio: "aspect-[3/4]",
    description:
      "A fluid tubular herringbone serpent chain banded in crimson coral red, obsidian black, and ivory rings. Flexible high-density scale articulation finished with a gold-toned lobster clasp and extender chain.",
    details: [
      "Drop 03 · Accessories",
      "Articulated serpent-scale herringbone link construction",
      "Crimson, black & ivory coral-snake banded motif",
      "Gold-toned lobster clasp with extender link chain",
    ],
    material: "Enamel-Coated Cast Metal Alloy",
    finish: "Satin Enamel Serpent Scale Finish",
    fit: "One Size — fixed standard neck chain length.",
    washCare: ["Wipe gently with dry microfiber cloth", "Store flat to preserve snake articulation"],
    availableSizes: ["One Size"],
    stock: { "One Size": 25 },
    status: "coming-soon",
    isUnisex: true,
    featured: true,
    tags: ["Drop 03", "Chains", "Serpent Chain", "Coral"],
    wearItWith: ["red-metal-juliet", "playboi-tee-black", "playboi-tee-white"],
    colorways: SERPENT_COLORWAYS,
  },
  {
    id: "grey-metal-juliet",
    slug: "grey-metal-juliet",
    name: "Grey Metal Juliet",
    code: "N°14",
    drop: "drop-03",
    dropLabel: "Drop 03 · Accessories",
    category: "accessories",
    subCategory: "cooling-glasses",
    price: "Rs. 999.00",
    originalPrice: "Rs. 1,499.00",
    img: greyMetalJuliet,
    imgBack: greyMetalJuliet,
    images: [greyMetalJuliet],
    imageLabels: ["Studio"],
    imageClass: "mix-blend-lighten",
    imageClassBack: "mix-blend-lighten",
    primaryImageLabel: "Studio",
    altImageLabel: "Studio",
    ratio: "aspect-[3/4]",
    description:
      "Brushed gunmetal silver wraparound frame fitted with muted slate grey smoke lenses and black temple sleeves.",
    details: [
      "Drop 03 · Accessories",
      "Sculpted liquid-metal wrap frame architecture",
      "Slate Grey dark smoke UV400 lenses",
      "Non-slip black silicone temple socks & contoured nose bridge",
    ],
    material: "Cast Metal Alloy Frame · UV400 Smoke Tint Lens",
    finish: "Brushed Gunmetal Frame · Slate Grey Lens",
    fit: "One Size — universal ergonomic wrap fit.",
    washCare: ["Clean lenses gently with included microfiber cloth", "Store in hard pouch"],
    availableSizes: ["One Size"],
    stock: { "One Size": 20 },
    status: "coming-soon",
    isUnisex: true,
    featured: true,
    tags: ["Drop 03", "Cooling Glasses", "Metal Juliet", "Eyewear"],
    wearItWith: ["bronze-serpent-chain", "playboi-tee-black", "yeoubi-ringer-tee"],
    colorways: JULIET_COLORWAYS,
  },
  {
    id: "bronze-serpent-chain",
    slug: "bronze-serpent-chain",
    name: "Bronze Serpent Chain",
    code: "N°15",
    drop: "drop-03",
    dropLabel: "Drop 03 · Accessories",
    category: "accessories",
    subCategory: "chains",
    price: "Rs. 899.00",
    originalPrice: "Rs. 1,299.00",
    img: bronzeSerpentChain,
    imgBack: bronzeSerpentChainAlt,
    images: [bronzeSerpentChain, bronzeSerpentChainAlt],
    imageLabels: ["Collar View", "Coiled View"],
    imageClass: "mix-blend-lighten",
    imageClassBack: "mix-blend-lighten",
    primaryImageLabel: "Collar View",
    altImageLabel: "Coiled View",
    ratio: "aspect-[3/4]",
    description:
      "Articulated serpent herringbone collar chain patterned in burnished bronze, slate charcoal, and ivory diamond chevrons. Fluid scale movement finished with a gold-toned lobster clasp and extender chain.",
    details: [
      "Drop 03 · Accessories",
      "Articulated serpent-scale herringbone link construction",
      "Burnished copper-bronze, charcoal & ivory chevron motif",
      "Gold-toned lobster clasp with extender link chain",
    ],
    material: "Enamel-Coated Cast Metal Alloy",
    finish: "Brushed Metallic Bronze & Viper Enamel Scale Finish",
    fit: "One Size — fixed standard neck chain length.",
    washCare: ["Wipe gently with dry microfiber cloth", "Store flat to preserve snake articulation"],
    availableSizes: ["One Size"],
    stock: { "One Size": 25 },
    status: "coming-soon",
    isUnisex: true,
    featured: true,
    tags: ["Drop 03", "Chains", "Serpent Chain", "Bronze"],
    wearItWith: ["grey-metal-juliet", "boring-baby-tee-butter", "leopard-rosette-scarf"],
    colorways: SERPENT_COLORWAYS,
  },
  {
    id: "pink-metal-juliet",
    slug: "pink-metal-juliet",
    name: "Pink Metal Juliet",
    code: "N°16",
    drop: "drop-03",
    dropLabel: "Drop 03 · Accessories",
    category: "accessories",
    subCategory: "cooling-glasses",
    price: "Rs. 999.00",
    originalPrice: "Rs. 1,499.00",
    img: pinkMetalJuliet,
    imgBack: pinkMetalJuliet,
    images: [pinkMetalJuliet],
    imageLabels: ["Studio"],
    imageClass: "mix-blend-lighten",
    imageClassBack: "mix-blend-lighten",
    primaryImageLabel: "Studio",
    altImageLabel: "Studio",
    ratio: "aspect-[3/4]",
    description:
      "Brushed titanium-toned wraparound silhouette featuring iridescent rose-pink mirror lenses and matching hot pink temple sleeves.",
    details: [
      "Drop 03 · Accessories",
      "Sculpted liquid-metal wrap frame architecture",
      "Iridescent Rose Pink mirror UV400 lenses",
      "Contrast hot pink silicone temple socks",
    ],
    material: "Cast Metal Alloy Frame · UV400 Iridescent Lens",
    finish: "Brushed Silver Frame · Pink Mirror Lens & Pink Temple Tips",
    fit: "One Size — universal ergonomic wrap fit.",
    washCare: ["Clean lenses gently with included microfiber cloth", "Store in hard pouch"],
    availableSizes: ["One Size"],
    stock: { "One Size": 20 },
    status: "coming-soon",
    isUnisex: true,
    featured: true,
    tags: ["Drop 03", "Cooling Glasses", "Metal Juliet", "Eyewear"],
    wearItWith: ["creator-tee-pink", "playboi-tee-white"],
    colorways: JULIET_COLORWAYS,
  },
  {
    id: "amber-serpent-chain",
    slug: "amber-serpent-chain",
    name: "Amber Serpent Chain",
    code: "N°17",
    drop: "drop-03",
    dropLabel: "Drop 03 · Accessories",
    category: "accessories",
    subCategory: "chains",
    price: "Rs. 899.00",
    originalPrice: "Rs. 1,299.00",
    img: amberSerpentChain,
    imgBack: amberSerpentChainAlt,
    images: [amberSerpentChain, amberSerpentChainAlt],
    imageLabels: ["Collar View", "Coiled View"],
    imageClass: "mix-blend-lighten",
    imageClassBack: "mix-blend-lighten",
    primaryImageLabel: "Collar View",
    altImageLabel: "Coiled View",
    ratio: "aspect-[3/4]",
    description:
      "Warm ochre-gold articulated herringbone serpent chain flecked with jet black and rust accents. High-texture snake pattern finished with a gold-toned lobster clasp and extender chain.",
    details: [
      "Drop 03 · Accessories",
      "Articulated serpent-scale herringbone link construction",
      "Ochre gold, black & terracotta python pattern",
      "Gold-toned lobster clasp with extender link chain",
    ],
    material: "Enamel-Coated Cast Metal Alloy",
    finish: "Antique Gold & Obsidian Enamel Scale Finish",
    fit: "One Size — fixed standard neck chain length.",
    washCare: ["Wipe gently with dry microfiber cloth", "Store flat to preserve snake articulation"],
    availableSizes: ["One Size"],
    stock: { "One Size": 25 },
    status: "coming-soon",
    isUnisex: true,
    featured: true,
    tags: ["Drop 03", "Chains", "Serpent Chain", "Amber"],
    wearItWith: ["black-metal-juliet", "boring-baby-tee-butter", "leopard-rosette-scarf"],
    colorways: SERPENT_COLORWAYS,
  },
  {
    id: "red-metal-juliet",
    slug: "red-metal-juliet",
    name: "Red Metal Juliet",
    code: "N°18",
    drop: "drop-03",
    dropLabel: "Drop 03 · Accessories",
    category: "accessories",
    subCategory: "cooling-glasses",
    price: "Rs. 999.00",
    originalPrice: "Rs. 1,499.00",
    img: redMetalJuliet,
    imgBack: redMetalJuliet,
    images: [redMetalJuliet],
    imageLabels: ["Studio"],
    imageClass: "mix-blend-lighten",
    imageClassBack: "mix-blend-lighten",
    primaryImageLabel: "Studio",
    altImageLabel: "Studio",
    ratio: "aspect-[3/4]",
    description:
      "Brushed silver alloy wrap frame housing fiery crimson-amber iridium lenses with stealth black silicone temple tips.",
    details: [
      "Drop 03 · Accessories",
      "Sculpted liquid-metal wrap frame architecture",
      "Fire Red-Amber mirror UV400 lenses",
      "Non-slip black silicone temple socks & contoured nose bridge",
    ],
    material: "Cast Metal Alloy Frame · UV400 Iridium Tint Lens",
    finish: "Brushed Silver Frame · Fire Red Lens",
    fit: "One Size — universal ergonomic wrap fit.",
    washCare: ["Clean lenses gently with included microfiber cloth", "Store in hard pouch"],
    availableSizes: ["One Size"],
    stock: { "One Size": 20 },
    status: "coming-soon",
    isUnisex: true,
    featured: true,
    tags: ["Drop 03", "Cooling Glasses", "Metal Juliet", "Eyewear"],
    wearItWith: ["crimson-serpent-chain", "playboi-tee-black", "boring-baby-tee-butter"],
    colorways: JULIET_COLORWAYS,
  },
  {
    id: "black-metal-juliet",
    slug: "black-metal-juliet",
    name: "Black Metal Juliet",
    code: "N°19",
    drop: "drop-03",
    dropLabel: "Drop 03 · Accessories",
    category: "accessories",
    subCategory: "cooling-glasses",
    price: "Rs. 999.00",
    originalPrice: "Rs. 1,499.00",
    img: blackMetalJuliet,
    imgBack: blackMetalJuliet,
    images: [blackMetalJuliet],
    imageLabels: ["Studio"],
    imageClass: "mix-blend-lighten",
    imageClassBack: "mix-blend-lighten",
    primaryImageLabel: "Studio",
    altImageLabel: "Studio",
    ratio: "aspect-[3/4]",
    description:
      "Stealth triple-black carbonized alloy wraparound frame paired with dark smoke lenses and matte black temple grips.",
    details: [
      "Drop 03 · Accessories",
      "Stealth gloss-carbon metal alloy wrap architecture",
      "Dark Smoke UV400 anti-glare lenses",
      "Non-slip black silicone temple socks & contoured nose bridge",
    ],
    material: "Cast Metal Alloy Frame · UV400 Dark Smoke Lens",
    finish: "Stealth Black Frame · Dark Smoke Lens",
    fit: "One Size — universal ergonomic wrap fit.",
    washCare: ["Clean lenses gently with included microfiber cloth", "Store in hard pouch"],
    availableSizes: ["One Size"],
    stock: { "One Size": 20 },
    status: "coming-soon",
    isUnisex: true,
    featured: true,
    tags: ["Drop 03", "Cooling Glasses", "Metal Juliet", "Eyewear"],
    wearItWith: ["amber-serpent-chain", "playboi-tee-black", "signature-tee-art-galleries"],
    colorways: JULIET_COLORWAYS,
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
