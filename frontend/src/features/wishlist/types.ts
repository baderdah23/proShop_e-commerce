export type { Product, Wishlist, WishlistItem } from "@/shared/types";

export interface WishlistsResponse {
  success: boolean;
  data: import("@/shared/types").Wishlist[];
}
