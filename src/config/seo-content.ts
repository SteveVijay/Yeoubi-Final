/**
 * YEOUBI — Centralized SEO & Metadata Configuration
 * 
 * Accurately covers Drop 01, Drop 02, and Drop 03 Accessories.
 * Fixes template bugs, generates per-page canonicals, and builds
 * Product, Offer, and BreadcrumbList JSON-LD schemas.
 */

import { parsePriceNum } from "@/lib/catalog";

export type PageSeoMeta = {
  title: string;
  description: string;
  keywords?: string[];
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  twitterTitle?: string;
  twitterDescription?: string;
};

/** Global brand and site default metadata */
export const SITE_SEO_CONFIG = {
  brandName: "YEOUBI",
  brandKorean: "여우비",
  tagline: "Quiet garments, restless people.",
  siteUrl: "https://yeoubi.in",
  defaultOgImage: "https://yeoubi.in/og-image.jpg",
  twitterHandle: "@yeoubi_inc",
  instagramHandle: "yeoubi.inc",
  contactEmail: "yeoubi.inc@gmail.com",
  country: "India",
  locale: "en_IN",
  defaultTitle: "YEOUBI - Unisex Streetwear, Scarves & Accessories",
  defaultDescription:
    "Independent streetwear and cyber-gothic hardware studio from Kerala, India. Heavyweight 240 GSM combed cotton tees, poly-woven satin scarves, and silver-toned metal jewelry.",
  themeColor: "#161514",

  globalKeywords: [
    "YEOUBI",
    "Yeoubi streetwear",
    "여우비",
    "unisex streetwear India",
    "heavyweight cotton tees",
    "240 GSM t-shirts",
    "poly-woven satin scarves",
    "cyber-gothic jewelry India",
    "ear cuffs without piercing",
    "waist chains streetwear",
    "liquid metal rings",
    "minimalist clothing brand",
    "quiet garments restless people",
    "Kerala streetwear label",
    "Drop 03 accessories",
  ],
};

/**
 * Static Page Metadata Configuration
 */
export const PAGES_SEO: Record<string, PageSeoMeta> = {
  home: {
    title: "YEOUBI - Unisex Streetwear, Tees, Scarves & Accessories",
    description:
      "YEOUBI is an independent streetwear studio from Kerala, India. Explore Drop 01 Originals, Drop 02 Heated Drop tees & satin scarves, and Drop 03 cyber-gothic metal accessories. Quiet garments for restless people.",
    keywords: [
      "YEOUBI streetwear",
      "unisex streetwear India",
      "Drop 01",
      "Drop 02 Heated Drop",
      "Drop 03 Accessories",
      "heavyweight cotton tees",
      "satin scarves",
      "ear cuffs",
      "waist chains",
      "Kerala fashion studio",
    ],
  },
  accessories: {
    title: "Drop 03 Accessories & Hardware | YEOUBI",
    description:
      "Explore Yeoubi Drop 03 accessories: sculpted metal ear cuffs, industrial waist chains, modular charms, spiked waist pendants, and adjustable free-size rings.",
    keywords: [
      "YEOUBI accessories",
      "Drop 03 hardware",
      "cyber-gothic metal",
      "ear cuffs no piercing",
      "streetwear waist chains",
      "adjustable streetwear rings",
      "cyber-gothic metal jewelry",
    ],
  },
  studio: {
    title: "Studio — Collaborations, Photos & Customer Fits | YEOUBI",
    description:
      "YEOUBI Studio: creative collaborations, campaign photos and videos, and fits sent in by customers.",
    keywords: [
      "YEOUBI studio",
      "YEOUBI collaborations",
      "YEOUBI customer photos",
      "streetwear lookbook archive",
    ],
  },
  journalIndex: {
    title: "Journal — Notes from the Studio | YEOUBI",
    description:
      "Unfiltered studio dispatches, process notes, and creative essays on garment construction and underground culture from YEOUBI.",
    keywords: [
      "YEOUBI journal",
      "streetwear design notes",
      "studio dispatches",
      "fashion archive India",
    ],
  },
  orderProcess: {
    title: "How Ordering Works & Fulfillment Protocol | YEOUBI",
    description:
      "Instant online checkout via Razorpay (UPI, Cards, Netbanking) plus Instagram DM ordering. 100% prepaid with defect replacement guarantee.",
    keywords: [
      "how to order YEOUBI",
      "YEOUBI order process",
      "prepaid streetwear checkout",
      "unboxing replacement guarantee",
    ],
  },
  shippingReturns: {
    title: "Shipping & Returns Policy | YEOUBI",
    description:
      "Free shipping across India. Dispatch within 1 week of payment, delivery within 1 week of dispatch. 7-day apparel exchanges. Hygiene policy for jewelry.",
    keywords: [
      "YEOUBI shipping policy",
      "YEOUBI return policy",
      "jewelry hygiene policy",
      "dispatch timeline",
    ],
  },
  sizeChart: {
    title: "Fit Guide & Size Charts — Tees, Scarves & Hardware | YEOUBI",
    description:
      "Complete sizing guide for Drop 02 oversized tees, Drop 01 boxy tees, satin scarves, free-size adjustable rings, waist chains, and necklace lengths.",
    keywords: [
      "YEOUBI size chart",
      "oversized tee fit guide",
      "free size adjustable rings",
      "waist chain length guide",
      "scarf dimensions",
    ],
  },
  contact: {
    title: "Contact & Studio Inquiry | YEOUBI",
    description:
      "Connect with the YEOUBI studio team in Kerala, India via Instagram DM @yeoubi.inc or email yeoubi.inc@gmail.com.",
    keywords: ["contact YEOUBI", "Yeoubi Instagram", "studio email"],
  },
  payment: {
    title: "Payment Methods & Security | YEOUBI",
    description:
      "Accepted prepaid payment options: UPI (Google Pay, PhonePe, Paytm), Debit/Credit Cards, and Netbanking via Razorpay. 100% secure checkout.",
    keywords: ["YEOUBI payment", "UPI payment", "Razorpay checkout", "prepaid only"],
  },
};

/**
 * Helper to build custom meta objects for Product pages
 * Correctly distinguishes between Tees, Scarves, and Accessories
 */
export function getProductSeo(piece: {
  name: string;
  description: string;
  price: string;
  code: string;
  category?: string;
  subCategory?: string;
  fabric?: string;
  material?: string;
  gsm?: number;
  slug: string;
  img: string;
  drop?: string;
}): PageSeoMeta & { jsonLd: object } {
  const isScarf = piece.category === "scarves";
  const isAccessory = piece.category === "accessories";
  const isDrop2Tee = piece.drop === "drop-02" && !isScarf && !isAccessory;

  // Accurate title per category (fixes 'undefined GSM tee' / 'Heavyweight Oversized Tee' on scarf)
  let title = `${piece.name} (${piece.code}) | YEOUBI`;
  let schemaCategory = "Apparel > Clothing > Shirts & Tops";
  const material = isAccessory ? piece.material || "Silver-Toned Metal Alloy" : piece.fabric || "Cotton";

  if (isAccessory) {
    const subLabel = piece.subCategory ? piece.subCategory.replace("-", " ") : "hardware";
    title = `${piece.name} (${piece.code}) — Drop 03 ${subLabel} | YEOUBI`;
    schemaCategory = `Apparel & Accessories > Jewelry > ${subLabel}`;
  } else if (isScarf) {
    title = `${piece.name} (${piece.code}) — Poly-Woven Satin Scarf | YEOUBI`;
    schemaCategory = "Apparel & Accessories > Clothing Accessories > Scarves & Bandanas";
  } else if (isDrop2Tee) {
    title = `${piece.name} (${piece.code}) — 240 GSM Oversized Streetwear Tee | YEOUBI`;
  } else {
    title = `${piece.name} (${piece.code}) — 240 GSM Boxy Streetwear Tee | YEOUBI`;
  }

  const description = `${piece.name} (${piece.code}): ${piece.description} Price: ${piece.price}.`;
  const fullUrl = `${SITE_SEO_CONFIG.siteUrl}/product/${piece.slug}`;
  const numericPrice = (parsePriceNum(piece.price) || 799).toFixed(2);

  const jsonLd = {
    "@context": "https://schema.org/",
    "@graph": [
      {
        "@type": "Product",
        name: piece.name,
        image: [piece.img],
        description: piece.description,
        sku: piece.code,
        brand: {
          "@type": "Brand",
          name: SITE_SEO_CONFIG.brandName,
        },
        offers: {
          "@type": "Offer",
          url: fullUrl,
          priceCurrency: "INR",
          price: numericPrice,
          itemCondition: "https://schema.org/NewCondition",
          availability: "https://schema.org/InStock",
          seller: {
            "@type": "Organization",
            name: SITE_SEO_CONFIG.brandName,
          },
        },
        material,
        category: schemaCategory,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_SEO_CONFIG.siteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: isAccessory ? "Accessories" : isScarf ? "Scarves" : "Tees",
            item: isAccessory
              ? `${SITE_SEO_CONFIG.siteUrl}/accessories`
              : `${SITE_SEO_CONFIG.siteUrl}/#collection`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: piece.name,
            item: fullUrl,
          },
        ],
      },
    ],
  };

  const keywords = [
    piece.name,
    piece.code,
    "YEOUBI product",
    isAccessory ? "streetwear jewelry India" : isScarf ? "satin scarf bandana" : `${piece.gsm || 240} GSM tee`,
    material,
  ];

  return {
    title,
    description,
    keywords,
    jsonLd,
  };
}

/**
 * Helper to build custom meta objects for Journal article pages
 */
export function getJournalEntrySeo(entry: {
  title: string;
  tagline: string;
  number: string;
  slug: string;
}): PageSeoMeta & { jsonLd: object } {
  const title = `${entry.title} — Journal Entry ${entry.number} | YEOUBI`;
  const description = `${entry.title}: ${entry.tagline} Notes from the YEOUBI studio.`;
  const fullUrl = `${SITE_SEO_CONFIG.siteUrl}/journal/${entry.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: entry.title,
    description: entry.tagline,
    url: fullUrl,
    author: {
      "@type": "Organization",
      name: SITE_SEO_CONFIG.brandName,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_SEO_CONFIG.brandName,
      url: SITE_SEO_CONFIG.siteUrl,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": fullUrl,
    },
  };

  return {
    title,
    description,
    keywords: [
      entry.title,
      `YEOUBI entry ${entry.number}`,
      "YEOUBI journal",
      "streetwear studio notes",
    ],
    jsonLd,
  };
}

/**
 * Schema.org Organization JSON-LD script content
 */
export const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_SEO_CONFIG.brandName,
  alternateName: SITE_SEO_CONFIG.brandKorean,
  url: SITE_SEO_CONFIG.siteUrl,
  logo: `${SITE_SEO_CONFIG.siteUrl}/favicon.png`,
  description: SITE_SEO_CONFIG.defaultDescription,
  sameAs: [
    `https://instagram.com/${SITE_SEO_CONFIG.instagramHandle}`,
    SITE_SEO_CONFIG.siteUrl,
  ],
  contactPoint: {
    "@type": "ContactPoint",
    email: SITE_SEO_CONFIG.contactEmail,
    contactType: "customer service",
    availableLanguage: ["English"],
  },
};

/**
 * Schema.org WebSite JSON-LD script content
 */
export const WEBSITE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_SEO_CONFIG.brandName,
  url: SITE_SEO_CONFIG.siteUrl,
  description: SITE_SEO_CONFIG.tagline,
};
