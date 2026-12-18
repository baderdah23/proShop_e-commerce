import type { Category } from "@/shared/types";

const photos: Record<string, string> = {
  "phones-tablets": "apple-iphone-17-128gb",
  monitors: "samsung-odyssey-g9-49",
  accessories: "g-pro-x-wireless-gaming-headset",
  "graphics-cards": "nvidia-geforce-rtx-4090-24gb",
};

/**
 * @param category Live or fallback category with its original image.
 * @returns The slug of the featured item in this category, if available.
 * @example categoryPhoto(category)
 */
export function categoryPhoto(category: Category): string | undefined {
  const slug = category.category_slug || category.slug || "";
  return Object.hasOwn(photos, slug) ? photos[slug] : undefined;
}
