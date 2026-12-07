import Link from "next/link";
import { ArrowLeft01Icon, StarIcon } from "hugeicons-react";
import type { Product } from "@/shared/types";
import { formatPrice } from "@/shared/utils";

export function ProductCard({ product }: { product: Product }) {
  const originalPrice = Number(product.price);
  const discountPrice = Number(product.discount_price);
  const hasDiscount = discountPrice > 0 && discountPrice < originalPrice;
  const price = hasDiscount ? discountPrice : originalPrice;

  return (
    <Link
      href={`/products/${encodeURIComponent(product.slug)}?id=${encodeURIComponent(product.product_id)}`}
      className="group flex min-w-0 flex-col border-b border-line pb-4 text-ink"
    >
      <div className="relative aspect-[5/4] overflow-hidden bg-surface">
        <img src={product.image_url} alt="" loading="lazy" decoding="async" className="size-full object-contain p-4 transition-transform duration-300 group-hover:scale-[1.04] sm:p-7" />
        {hasDiscount && (
          <span dir="ltr" className="absolute start-2 top-2 bg-ink px-2 py-1 font-latin text-xs font-bold text-white">
            −{Math.round((1 - price / originalPrice) * 100)}%
          </span>
        )}
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
        <span>{product.brand_name || product.category_name}</span>
        <span className="inline-flex items-center gap-1"><StarIcon size={12} className="fill-current" />{product.rating_avg} ({product.rating_count})</span>
      </div>
      <h3 dir="auto" className="my-2 line-clamp-2 text-start text-base font-bold leading-snug">{product.name}</h3>
      <div className="mt-auto flex items-end justify-between gap-2 pt-2">
        <span className="flex flex-wrap items-baseline gap-2 font-latin">
          <b dir="ltr">{formatPrice(price)}</b>
          {hasDiscount && <del dir="ltr" className="text-xs text-muted">{formatPrice(originalPrice)}</del>}
        </span>
        <ArrowLeft01Icon size={17} className="shrink-0" />
      </div>
    </Link>
  );
}
