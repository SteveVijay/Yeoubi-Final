/**
 * Drop 03 Configuration
 * Change the launch date, name, and status here to update the entire site.
 */

export const DROP_03_CONFIG = {
  id: "drop-03",
  name: "Drop 03 · Accessories",
  shortName: "Drop 03",
  theme: "Cyber-Gothic Metal & Restless Silver",
  tagline: "Streetwear hardware built for the long walk home.",
  /** Target launch date for Drop 03 (ISO-8601 string). */
  launchDate: "2026-12-25T00:00:00+05:30",
  /**
   * Helper that checks if Drop 03 is still in countdown/coming-soon mode.
   * Compares client local time with launchDate.
   */
  isComingSoon(): boolean {
    return new Date().getTime() < new Date(this.launchDate).getTime();
  },
  /** Bundle discount percentage when purchasing a complete stack/look */
  bundleDiscountPercent: 15,
};

export interface SubCategoryConfig {
  id: string;
  name: string;
  slug: string;
  description: string;
  tagline: string;
}

export const ACCESSORY_SUBCATEGORIES: SubCategoryConfig[] = [
  {
    id: "cooling-glasses",
    slug: "cooling-glasses",
    name: "Cooling Glasses",
    description: "Sculpted metal wraparound frames with polarized mirror and smoke lenses.",
    tagline: "Sculpted metal wrap frames.",
  },
  {
    id: "chains",
    slug: "chains",
    name: "Chains",
    description: "Articulated serpent herringbone & sculpted neck chains.",
    tagline: "Fluid articulated serpent chain hardware.",
  },
];
