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
    id: "ear-cuffs",
    slug: "ear-cuffs",
    name: "Ear Cuffs",
    description: "No piercing required. Clip-on, wrap and cartilage cuffs in liquid chrome finish.",
    tagline: "Spiky cyber-gothic metal without piercing.",
  },
  {
    id: "waist-chains",
    slug: "waist-chains",
    name: "Waist Chains",
    description: "Heavyweight steel link & curb chains with adjustable carabiner clasps.",
    tagline: "Heavy draping steel hardware.",
  },
  {
    id: "charms",
    slug: "charms",
    name: "Charms",
    description: "Detachable modular charms for chains, belt loops, bags and scarves.",
    tagline: "Modular talisman hardware.",
  },
  {
    id: "waist-charms",
    slug: "waist-charms",
    name: "Waist Charms",
    description: "Carabiner drop charms and key-ring pendants crafted for trousers and belts.",
    tagline: "Drape from belt loops and pockets.",
  },
  {
    id: "necklaces",
    slug: "necklaces",
    name: "Neck Pieces & Chains",
    description: "Liquid chrome chokers, barbed link chains, and layered gothic rosary chains.",
    tagline: "Sharp silhouette neckwear.",
  },
  {
    id: "rings",
    slug: "rings",
    name: "Rings",
    description: "Thorn bands, liquid metal signets, claw rings, and sculptured gothic bands.",
    tagline: "Heavyweight chrome silver bands.",
  },
];
