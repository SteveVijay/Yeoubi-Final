/**
 * YEOUBI — Centralized SEO, Structured Data & Metadata Configuration
 *
 * Covers local & national Kerala / India discovery for Yeoubi streetwear apparel,
 * heavyweight 240 GSM tees, poly-woven satin scarves, and Drop 03 streetwear
 * jewellery & metal hardware (ear cuffs, waist chains, waist charms, chokers, rings).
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
  regionCode: "IN-KL",
  regionName: "Kerala, India",
  country: "India",
  locale: "en_IN",
  defaultTitle: "YEOUBI — Streetwear Clothing Brand & Store in Kerala, India",
  defaultDescription:
    "YEOUBI is an independent streetwear clothing brand & online store from Kerala, India. Shop heavyweight 240 GSM oversized cotton tees, poly-woven satin scarves, and streetwear jewellery including waist charms, waist chains, ear cuffs & rings.",
  themeColor: "#161514",

  globalKeywords: [
    "clothing brands in Kerala",
    "clothing store in Kerala",
    "best clothing brand in Kerala",
    "Kerala streetwear clothing brand",
    "clothing brand India",
    "best streetwear brand India",
    "YEOUBI",
    "Yeoubi clothing",
    "Yeoubi streetwear",
    "여우비",
    "unisex streetwear India",
    "streetwear jewellery India",
    "streetwear accessories Kerala",
    "waist charms",
    "waist chains streetwear",
    "ear cuffs without piercing",
    "adjustable free size rings",
    "240 GSM heavyweight cotton tees",
    "oversized streetwear t-shirts",
    "poly-woven satin scarves",
    "cyber-gothic jewelry India",
  ],
};

/** Converts relative site/Vite asset URLs to absolute canonical URLs for meta & schema tags. */
export function toAbsoluteUrl(url?: string): string {
  if (!url) return SITE_SEO_CONFIG.defaultOgImage;
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  return `${SITE_SEO_CONFIG.siteUrl}${url.startsWith("/") ? "" : "/"}${url}`;
}

/**
 * Static Page Metadata Configuration
 */
export const PAGES_SEO: Record<string, PageSeoMeta> = {
  home: {
    title: "YEOUBI — Streetwear Clothing Brand & Store in Kerala, India",
    description:
      "YEOUBI is an independent streetwear clothing brand and online clothing store from Kerala, India. Explore 240 GSM oversized & boxy tees, satin scarves, and streetwear jewellery — ear cuffs, waist chains, waist charms & rings.",
    keywords: [
      "clothing brands in Kerala",
      "clothing store in Kerala",
      "best clothing brand in Kerala",
      "streetwear clothing brand India",
      "streetwear jewellery",
      "waist charms",
      "waist chains",
      "YEOUBI streetwear",
      "240 GSM oversized tees",
      "satin scarves",
      "ear cuffs",
    ],
  },
  shop: {
    title: "Shop All Streetwear Clothing, Scarves & Jewellery · Kerala | YEOUBI",
    description:
      "Browse the full YEOUBI clothing & streetwear jewellery store from Kerala, India — 240 GSM heavyweight tees, satin scarves, waist charms, waist chains, ear cuffs & free-size rings.",
    keywords: [
      "clothing store in Kerala",
      "shop YEOUBI",
      "streetwear clothing India",
      "streetwear jewellery India",
      "waist charms",
      "waist chains",
      "oversized graphic tees",
    ],
  },
  tees: {
    title: "240 GSM Heavyweight Streetwear Tees · Kerala Clothing Brand | YEOUBI",
    description:
      "Shop heavyweight 240 GSM combed ring-spun cotton streetwear t-shirts crafted by YEOUBI in Kerala, India — oversized Heated Drop & boxy Originals cuts.",
    keywords: [
      "streetwear tees India",
      "240 GSM oversized t-shirts",
      "clothing brands in Kerala",
      "heavyweight boxy tees Kerala",
      "unisex streetwear clothing",
    ],
  },
  scarves: {
    title: "Poly-Woven Liquid Satin Scarves & Bandanas | YEOUBI",
    description:
      "Shop YEOUBI poly-woven satin square scarves and bandanas in 55×55 cm and 80×80 cm cuts — high-sheen unisex streetwear accessories shipped across Kerala & India.",
    keywords: [
      "satin scarves India",
      "streetwear bandana scarf",
      "unisex silk finish scarf Kerala",
      "YEOUBI Drop 02 scarves",
    ],
  },
  accessories: {
    title: "Streetwear Jewellery — Waist Charms, Waist Chains, Ear Cuffs & Rings | YEOUBI",
    description:
      "Shop YEOUBI Drop 03 streetwear jewellery & hardware in Kerala & India: sculpted non-piercing ear cuffs, industrial waist chains, waist charms, chokers & adjustable free-size rings.",
    keywords: [
      "streetwear jewellery India",
      "streetwear accessories Kerala",
      "waist charms",
      "waist chains",
      "ear cuffs no piercing",
      "adjustable streetwear rings",
      "cyber-gothic metal jewelry",
    ],
  },
  studio: {
    title: "Studio — Kerala Streetwear Lookbook & Collaborations | YEOUBI",
    description:
      "Inside the YEOUBI streetwear clothing & accessory studio in Kerala, India: campaign photography, editorial lookbooks, collaborations, and customer fits.",
    keywords: [
      "YEOUBI studio Kerala",
      "Kerala streetwear clothing brand",
      "streetwear lookbook archive",
      "YEOUBI customer fits",
    ],
  },
  journalIndex: {
    title: "Journal — Notes from the Kerala Streetwear Studio | YEOUBI",
    description:
      "Unfiltered studio dispatches, garment build notes, and creative essays on independent fashion, fabric craft, and culture from YEOUBI in Kerala.",
    keywords: [
      "YEOUBI journal",
      "Kerala streetwear brand story",
      "streetwear design notes India",
      "fashion archive India",
    ],
  },
  orderProcess: {
    title: "How Ordering Works & Fulfillment Protocol | YEOUBI",
    description:
      "Instant online checkout via Razorpay (UPI, Cards, Netbanking) plus Instagram DM ordering. 100% prepaid with defect replacement guarantee across India.",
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
      "Flat ₹50 delivery across Kerala & India. Dispatch within 1 week of payment, delivery within 1 week of dispatch. 7-day apparel exchanges.",
    keywords: [
      "YEOUBI shipping policy",
      "streetwear shipping India",
      "YEOUBI return policy",
      "jewelry hygiene policy",
    ],
  },
  sizeChart: {
    title: "Fit Guide & Size Charts — Tees, Scarves & Jewellery | YEOUBI",
    description:
      "Complete sizing guide for YEOUBI Drop 02 oversized tees, Drop 01 boxy tees, satin scarves, free-size adjustable rings, waist chains & necklaces.",
    keywords: [
      "YEOUBI size chart",
      "oversized tee fit guide",
      "free size adjustable rings",
      "waist chain length guide",
      "scarf dimensions",
    ],
  },
  contact: {
    title: "Contact & Kerala Studio Inquiry | YEOUBI",
    description:
      "Connect with the YEOUBI streetwear clothing & jewellery studio in Kerala, India via Instagram DM @yeoubi.inc or email yeoubi.inc@gmail.com.",
    keywords: ["contact YEOUBI", "YEOUBI Kerala", "Yeoubi Instagram", "studio email"],
  },
  payment: {
    title: "Payment Methods & Security | YEOUBI",
    description:
      "Accepted prepaid payment options: UPI (Google Pay, PhonePe, Paytm), Debit/Credit Cards, and Netbanking via Razorpay. 100% secure checkout.",
    keywords: ["YEOUBI payment", "UPI payment", "Razorpay checkout", "prepaid only"],
  },
};

/**
 * Helper to build custom meta & Schema.org objects for Product pages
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
  status?: "live" | "sold-out" | "coming-soon";
  slug: string;
  img: string;
  imgBack?: string;
  drop?: string;
}): PageSeoMeta & { jsonLd: object } {
  const isScarf = piece.category === "scarves";
  const isAccessory = piece.category === "accessories";
  const isDrop2Tee = piece.drop === "drop-02" && !isScarf && !isAccessory;

  let title = `${piece.name} (${piece.code}) | YEOUBI`;
  let schemaCategory = "Apparel > Clothing > Shirts & Tops";
  const material = isAccessory ? piece.material || "Sculpted Metal Alloy" : piece.fabric || "Cotton";

  if (isAccessory) {
    const subLabel = piece.subCategory ? piece.subCategory.replace("-", " ") : "hardware";
    title = `${piece.name} (${piece.code}) — Streetwear ${subLabel} | YEOUBI`;
    schemaCategory = `Apparel & Accessories > Jewelry > ${subLabel}`;
  } else if (isScarf) {
    title = `${piece.name} (${piece.code}) — Poly-Woven Satin Scarf | YEOUBI`;
    schemaCategory = "Apparel & Accessories > Clothing Accessories > Scarves & Bandanas";
  } else if (isDrop2Tee) {
    title = `${piece.name} (${piece.code}) — 240 GSM Oversized Streetwear Tee | YEOUBI`;
  } else {
    title = `${piece.name} (${piece.code}) — 240 GSM Boxy Streetwear Tee | YEOUBI`;
  }

  const description = `${piece.name} (${piece.code}): ${piece.description} Price: ${piece.price}. Shipping across India from YEOUBI Kerala.`;
  const fullUrl = `${SITE_SEO_CONFIG.siteUrl}/product/${piece.slug}`;
  const numericPrice = (parsePriceNum(piece.price) || 799).toFixed(2);
  const availability =
    piece.status === "sold-out"
      ? "https://schema.org/OutOfStock"
      : piece.status === "coming-soon"
        ? "https://schema.org/PreOrder"
        : "https://schema.org/InStock";

  const images = [toAbsoluteUrl(piece.img)];
  if (piece.imgBack && piece.imgBack !== piece.img) {
    images.push(toAbsoluteUrl(piece.imgBack));
  }

  const jsonLd = {
    "@context": "https://schema.org/",
    "@graph": [
      {
        "@type": "Product",
        name: piece.name,
        image: images,
        description: piece.description,
        sku: piece.code,
        url: fullUrl,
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
          availability,
          seller: {
            "@type": "Organization",
            name: SITE_SEO_CONFIG.brandName,
          },
          shippingDetails: {
            "@type": "OfferShippingDetails",
            shippingRate: {
              "@type": "MonetaryAmount",
              value: "50",
              currency: "INR",
            },
            shippingDestination: {
              "@type": "DefinedRegion",
              addressCountry: "IN",
            },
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
            name: isAccessory ? "Streetwear Accessories" : isScarf ? "Satin Scarves" : "Streetwear Tees",
            item: isAccessory
              ? `${SITE_SEO_CONFIG.siteUrl}/accessories`
              : isScarf
                ? `${SITE_SEO_CONFIG.siteUrl}/scarves`
                : `${SITE_SEO_CONFIG.siteUrl}/tees`,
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
    "YEOUBI",
    "clothing store in Kerala",
    isAccessory
      ? `streetwear jewellery India, ${piece.subCategory?.replace("-", " ") || "accessories"}`
      : isScarf
        ? "satin scarf bandana"
        : `${piece.gsm || 240} GSM streetwear tee`,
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
 * Helper to build CollectionPage + ItemList JSON-LD for category and catalog pages
 */
export function buildCollectionJsonLd({
  name,
  description,
  url,
  items,
}: {
  name: string;
  description: string;
  url: string;
  items: { name: string; slug: string; img: string; price: string }[];
}): object {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    description,
    url,
    isPartOf: {
      "@type": "WebSite",
      name: SITE_SEO_CONFIG.brandName,
      url: SITE_SEO_CONFIG.siteUrl,
    },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: items.length,
      itemListElement: items.map((item, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: `${SITE_SEO_CONFIG.siteUrl}/product/${item.slug}`,
        name: item.name,
        image: toAbsoluteUrl(item.img),
      })),
    },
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
  const description = `${entry.title}: ${entry.tagline} Notes from the YEOUBI studio in Kerala, India.`;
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
      "Kerala streetwear clothing brand",
    ],
    jsonLd,
  };
}

/**
 * Schema.org Organization + ClothingStore + OnlineStore JSON-LD
 */
export const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": ["Organization", "ClothingStore", "OnlineStore"],
  name: SITE_SEO_CONFIG.brandName,
  alternateName: [SITE_SEO_CONFIG.brandKorean, "Yeoubi Clothing", "Yeoubi Streetwear"],
  url: SITE_SEO_CONFIG.siteUrl,
  logo: `${SITE_SEO_CONFIG.siteUrl}/favicon.png`,
  image: SITE_SEO_CONFIG.defaultOgImage,
  description: SITE_SEO_CONFIG.defaultDescription,
  priceRange: "₹249 – ₹1,499",
  currenciesAccepted: "INR",
  address: {
    "@type": "PostalAddress",
    addressRegion: "Kerala",
    addressCountry: "IN",
  },
  areaServed: [
    {
      "@type": "AdministrativeArea",
      name: "Kerala",
    },
    {
      "@type": "Country",
      name: "India",
    },
  ],
  knowsAbout: [
    "Streetwear Clothing",
    "Heavyweight 240 GSM Oversized Cotton Tees",
    "Poly-Woven Satin Scarves",
    "Streetwear Jewellery",
    "Waist Charms",
    "Waist Chains",
    "Non-Piercing Ear Cuffs",
    "Adjustable Free-Size Rings",
  ],
  sameAs: [`https://instagram.com/${SITE_SEO_CONFIG.instagramHandle}`, SITE_SEO_CONFIG.siteUrl],
  contactPoint: {
    "@type": "ContactPoint",
    email: SITE_SEO_CONFIG.contactEmail,
    contactType: "customer service",
    areaServed: "IN",
    availableLanguage: ["English"],
  },
};

/**
 * Schema.org WebSite JSON-LD
 */
export const WEBSITE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_SEO_CONFIG.brandName,
  alternateName: SITE_SEO_CONFIG.brandKorean,
  url: SITE_SEO_CONFIG.siteUrl,
  description: SITE_SEO_CONFIG.defaultDescription,
};
