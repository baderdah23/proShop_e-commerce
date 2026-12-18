import type { Product, Wishlist } from "./types";

/**
 * Checks whether a product is present in the user's wishlist.
 */
export function isProductWishlisted(
  wishlists: Wishlist[],
  productId?: string,
): boolean {
  if (!productId) return false;
  return wishlists.some((item) => item.product_id === productId);
}

/**
 * Returns the effective display/purchase price for a wishlist product
 * (discount price if present, otherwise regular price).
 */
export function getEffectiveWishlistPrice(product: Product): number {
  return Number(product.discount_price || product.price);
}

/**
 * Builds the canonical product detail URL for a wishlist product.
 */
export function getWishlistProductHref(product: Product): string {
  return `/products/${encodeURIComponent(product.slug)}?id=${encodeURIComponent(product.product_id)}`;
}
