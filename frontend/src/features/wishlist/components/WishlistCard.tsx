"use client";

import { ProductPhoto } from "@/shared/components/ProductPhoto";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { WishlistControl } from "./WishlistButton";
import { ShoppingBag01Icon } from "hugeicons-react";
import { Button } from "@/shared/components/Button";
import { formatPrice } from "@/shared/utils";
import { useWishlistToggle } from "../hooks/useWishlistToggle";
import type { Wishlist } from "../types";
import { getEffectiveWishlistPrice, getWishlistProductHref } from "../utils";

interface WishlistCardProps {
  item: Wishlist;
}

/**
 * Displays a single product card inside the user's wishlist page.
 */
export function WishlistCard({ item }: WishlistCardProps) {
  const router = useRouter();
  const product = item.product;

  const { isLoading, toggle: handleRemove } = useWishlistToggle({
    productId: product?.product_id ?? item.product_id,
    initialWishlisted: true,
    onSuccess: () => router.refresh(),
  });

  if (!product) return null;

  const effectivePrice = getEffectiveWishlistPrice(product);
  const productHref = getWishlistProductHref(product);

  return (
    <div className="group min-w-0">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-paper">
        <ProductPhoto
          slug={product.slug}
          src={product.image_url}
          alt={product.name}
          className="p-[12%] transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute end-3 top-3">
          <WishlistControl compact selected pending={isLoading} onClick={handleRemove} />
        </div>
      </div>
      <div className="space-y-3 px-1 pb-1 pt-4">
        <Link
          href={productHref}
          className="block line-clamp-2 text-base font-bold leading-6 text-ink transition-colors hover:text-spice"
        >
          {product.name}
        </Link>
        <div className="flex items-center justify-between gap-3">
          <strong className="font-latin text-xl font-black tracking-tight text-black">
            {formatPrice(effectivePrice)}
          </strong>
          <Button size="sm" onClick={() => router.push(productHref)}>
            <ShoppingBag01Icon size={14} />
            عرض المنتج
          </Button>
        </div>
      </div>
    </div>
  );
}
