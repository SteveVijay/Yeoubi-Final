import type { Piece } from "@/data/pieces";

export type PriceRange = "all" | "under-500" | "500-999" | "1000-plus";
export type SortOption = "featured" | "price-asc" | "price-desc" | "number" | "name";

/**
 * Extracts the numeric price from display strings like "Rs. 1,199.00", "₹499", or "799".
 * Matches the first digit sequence instead of stripping non-digits so the period in "Rs."
 * does not turn the amount into a leading fractional decimal (e.g. ".799.00" -> 0.799).
 */
export function parsePriceNum(priceStr: string): number {
  if (!priceStr) return 0;
  const match = priceStr.replace(/,/g, "").match(/\d+(?:\.\d+)?/);
  if (!match) return 0;
  const parsed = parseFloat(match[0]);
  return Number.isFinite(parsed) ? parsed : 0;
}

/** Returns true when a piece's display price falls within the selected INR price bracket. */
export function matchesPriceRange(priceStr: string, priceRange: PriceRange): boolean {
  if (priceRange === "all") return true;
  const numPrice = parsePriceNum(priceStr);
  if (priceRange === "under-500") return numPrice < 500;
  if (priceRange === "500-999") return numPrice >= 500 && numPrice < 1000;
  if (priceRange === "1000-plus") return numPrice >= 1000;
  return true;
}

/** Returns a newly sorted copy of pieces for catalog grids without mutating the source array. */
export function sortPieces(list: Piece[], sortBy: SortOption): Piece[] {
  if (sortBy === "featured") return list;
  return [...list].sort((a, b) => {
    if (sortBy === "price-asc") {
      return parsePriceNum(a.price) - parsePriceNum(b.price);
    }
    if (sortBy === "price-desc") {
      return parsePriceNum(b.price) - parsePriceNum(a.price);
    }
    if (sortBy === "number") {
      return a.code.localeCompare(b.code, undefined, { numeric: true });
    }
    if (sortBy === "name") {
      return a.name.localeCompare(b.name);
    }
    return 0;
  });
}
