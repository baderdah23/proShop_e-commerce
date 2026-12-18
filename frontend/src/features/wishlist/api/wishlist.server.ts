import { fetchOrFallback } from "@/lib/api/fetch-or-fallback";
import type { Wishlist, WishlistsResponse } from "../types";

/**
 * Fetches the authenticated user's wishlist from the backend on the server.
 * Returns an empty array when unauthenticated or when the backend is unavailable.
 */
export async function getServerWishlists(
  sessionToken?: string,
): Promise<Wishlist[]> {
  if (!sessionToken) return [];

  const res = await fetchOrFallback<WishlistsResponse | null>(
    "wishlists",
    null,
    { Cookie: `token=${sessionToken}` },
  );

  return res?.data ?? [];
}
