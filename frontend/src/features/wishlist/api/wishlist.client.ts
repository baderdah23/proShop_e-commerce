import { clientFetch } from "@/lib/api/client";

/**
 * Adds a product to the authenticated user's wishlist.
 */
export async function addToWishlist(productId: string): Promise<void> {
  await clientFetch<void>("wishlists", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ productId }),
    credentials: "include",
  });
}

/**
 * Removes a product from the authenticated user's wishlist.
 */
export async function removeFromWishlist(productId: string): Promise<void> {
  await clientFetch<void>(`wishlists/${encodeURIComponent(productId)}`, {
    method: "DELETE",
    credentials: "include",
  });
}
