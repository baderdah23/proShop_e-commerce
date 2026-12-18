import Link from "next/link";
import { ShoppingBag01Icon, StarIcon } from "hugeicons-react";
import type { Product } from "@/shared/types";
import { ProductPhoto } from "@/shared/components/ProductPhoto";
import { cn } from "@/shared/utils";

interface CardProps {
  product: Product;
  compact?: boolean;
}

const dollars = new Intl.NumberFormat("en-US", {
  style: "currency", currency: "USD", trailingZeroDisplay: "stripIfInteger",
});

/**
 * @param props Catalog record, horizontal shelf treatment.
 * @returns A product detail link with pricing and rating.
 * @example <ProductCard product={product} />
 */
export function ProductCard({ product, compact = false }: CardProps) {
  const original = Number(product.price);
  const discount = Number(product.discount_price);
  const price = discount > 0 && discount < original ? discount : original;
  const href = `/products/${encodeURIComponent(product.slug)}?id=${encodeURIComponent(product.product_id)}`;

  return (
    <article className="min-w-0">
      <Link href={href} className={cn("group flex h-full gap-3 sm:gap-4", compact ? "items-center" : "flex-col")}>
        <div className={cn("relative isolate grid shrink-0 place-items-center overflow-hidden rounded-2xl bg-paper", compact ? "aspect-square w-[41%] max-w-64 md:aspect-[1.32]" : "aspect-[1.06] w-full")}>
          <ProductPhoto slug={product.slug} src={product.image_url}
            className={cn("absolute inset-0 p-[14%] transition-transform duration-300 group-hover:scale-105", compact ? "pt-10 sm:pt-14" : "pt-[24%] sm:p-[16%]")} />
          {price < original && (
            <span dir="ltr" className="absolute top-2 right-2 rounded-full bg-white px-2 py-1 text-[11px] font-extrabold text-spice sm:top-4 sm:right-4 sm:text-[13px]">
              −{Math.round((1 - price / original) * 100)}%
            </span>
          )}
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-2 px-0.5">
          <div className="flex flex-wrap items-center justify-between gap-1 text-[11px] font-semibold text-muted sm:text-[13px]">
            <bdi>{product.brand_name || product.category_name}</bdi>
            <span dir="ltr" className="inline-flex items-center gap-1">
              <StarIcon size={14} aria-hidden className="fill-amber-400 text-amber-400" />
              <b className="text-ink">{Number(product.rating_avg).toFixed(1)}</b> ({product.rating_count})
            </span>
          </div>
          <h3 dir="auto" className="line-clamp-2 text-right text-sm font-extrabold leading-snug tracking-tight group-hover:text-spice sm:text-lg">{product.name}</h3>
          <div className="mt-auto flex items-center justify-between gap-1 pt-2">
            <span className="flex min-w-0 flex-wrap items-baseline gap-x-2 font-latin">
              <bdi className="text-base font-extrabold sm:text-[22px]">{dollars.format(price)}</bdi>
              {price < original && <del dir="ltr" className="text-xs text-muted sm:text-sm">{dollars.format(original)}</del>}
            </span>
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-ink text-white group-hover:bg-spice sm:size-11">
              <ShoppingBag01Icon size={18} aria-hidden />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
