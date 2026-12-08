import { SIZES, type Size } from "@/data/pieces";

export type SizeRow = {
  size: Size | string;
  chest: number;
  length: number;
  shoulder?: number;
  sleeve?: number;
};

export type ScarfSizeRow = {
  size: string;
  dimensionsCm: string;
  dimensionsInches: string;
  recommendedUse: string;
};

export type RingSizeRow = {
  indiaSize: number;
  usSize: number;
  diameterMm: number;
  circumferenceMm: number;
};

export type LengthGuideRow = {
  length: string;
  inches: number;
  cm: number;
  placement: string;
};

/** Drop 02 Tees — Unisex Oversized Fit (Chest, Length & Shoulder in inches). */
export const DROP2_TEE_SIZE_CHART: SizeRow[] = [
  { size: "XS", chest: 40, length: 27, shoulder: 18 },
  { size: "S", chest: 42, length: 28, shoulder: 19 },
  { size: "M", chest: 44, length: 29, shoulder: 20 },
  { size: "L", chest: 46, length: 30, shoulder: 21 },
  { size: "XL", chest: 48, length: 31, shoulder: 22 },
  { size: "2XL", chest: 50, length: 32, shoulder: 23 },
];

/** Drop 01 Tees — Boxy Fit (Chest & Length in inches). */
export const TEE_SIZE_CHART: SizeRow[] = [
  { size: "XS", chest: 40, length: 24 },
  { size: "S", chest: 42, length: 25 },
  { size: "M", chest: 44, length: 26 },
  { size: "L", chest: 46, length: 27 },
  { size: "XL", chest: 48, length: 28 },
];

/** Satin Scarves — dimensions & styling guide. */
export const SCARF_SIZE_CHART: ScarfSizeRow[] = [
  {
    size: "55×55 cm",
    dimensionsCm: "55 × 55 cm",
    dimensionsInches: '21.6" × 21.6"',
    recommendedUse: "Bandana, neckerchief, wrist wrap, handbag accessory",
  },
  {
    size: "80×80 cm",
    dimensionsCm: "80 × 80 cm",
    dimensionsInches: '31.5" × 31.5"',
    recommendedUse: "Full head wrap, draped neck scarf, bandana top, light shawl",
  },
];

/** Rings — India (standard) vs US sizing, diameter & circumference. */
export const RING_SIZE_CHART: RingSizeRow[] = [
  { indiaSize: 7, usSize: 4.5, diameterMm: 15.0, circumferenceMm: 47.1 },
  { indiaSize: 8, usSize: 5.0, diameterMm: 15.3, circumferenceMm: 48.0 },
  { indiaSize: 9, usSize: 5.5, diameterMm: 15.6, circumferenceMm: 49.0 },
  { indiaSize: 10, usSize: 6.0, diameterMm: 16.0, circumferenceMm: 50.3 },
  { indiaSize: 11, usSize: 6.5, diameterMm: 16.3, circumferenceMm: 51.2 },
  { indiaSize: 12, usSize: 7.0, diameterMm: 16.7, circumferenceMm: 52.5 },
  { indiaSize: 14, usSize: 7.5, diameterMm: 17.3, circumferenceMm: 54.4 },
  { indiaSize: 16, usSize: 8.0, diameterMm: 18.0, circumferenceMm: 56.5 },
  { indiaSize: 18, usSize: 9.0, diameterMm: 18.7, circumferenceMm: 58.7 },
  { indiaSize: 20, usSize: 10.0, diameterMm: 19.3, circumferenceMm: 60.6 },
];

/** Necklaces & Chains — length placement guide. */
export const NECKLACE_LENGTH_CHART: LengthGuideRow[] = [
  { length: '16" Choker', inches: 16, cm: 40.6, placement: "Sits snugly around the base of the throat" },
  { length: '18" Collarbone', inches: 18, cm: 45.7, placement: "Rests right at the collarbone; classic tee length" },
  { length: '20" Mid-Chest', inches: 20, cm: 50.8, placement: "Falls between collarbone and center of chest" },
  { length: '22" Low-Chest', inches: 22, cm: 55.9, placement: "Long chain drape, great for pairing with pendants" },
];

/** Waist Chains — sizing & adjustable range. */
export const WAIST_CHAIN_SIZE_CHART = [
  { size: "S/M (26-32\")", rangeInches: "26\" – 32\"", rangeCm: "66 – 81 cm", fit: "Fits waist sizes 26 to 32 with 2\" extension links" },
  { size: "L/XL (32-38\")", rangeInches: "32\" – 38\"", rangeCm: "81 – 96 cm", fit: "Fits waist sizes 32 to 38 with 2\" extension links" },
  { size: "Custom / One-Size", rangeInches: "28\" – 40\"", rangeCm: "71 – 102 cm", fit: "Fully adjustable carabiner links across any belt loop or denim rise" },
];

export const HOW_TO_MEASURE = [
  {
    title: "Chest (Tees)",
    body: "Lay a tee you already own flat. Measure straight across from armpit to armpit, then double it. Compare that number to the chest column.",
  },
  {
    title: "Length (Tees)",
    body: "Measure from the highest point of the shoulder seam straight down to the bottom hem.",
  },
  {
    title: "Rings (Free Size)",
    body: "All current Yeoubi Drop 03 rings feature an open adjustable cuff design in universal Free Size. Gently flex the band once to fit comfortably on your chosen finger without over-bending.",
  },
  {
    title: "Waist & Hip Chain",
    body: "Wrap a flexible tape measure around where you want the chain to drape — either at your natural waist for a high fit, or across your hip bones for a relaxed low-rise streetwear drop.",
  },
  {
    title: "Necklace Length",
    body: "Use a piece of string cut to 16\", 18\", or 20\". Drape it around your neck to see where the pendant or link chain sits against your tee neckline.",
  },
  {
    title: "Scarves",
    body: "55×55 cm is ideal for classic bandana styling or neck ties. 80×80 cm offers generous length for head scarves, shawl drapes, and layered wear.",
  },
] as const;

export const SIZE_HELP_NOTE =
  "Drop 02 tees run in an oversized streetwear fit, while Drop 01 features a classic boxy cut. Accessories are crafted unisex. Need help finding your ring or chain size? DM us on Instagram @yeoubi.inc and we will guide you.";

export { SIZES };
