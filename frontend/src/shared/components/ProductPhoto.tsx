import Image from "next/image";
import { ImageNotFound01Icon } from "hugeicons-react";
import { productPhotos } from "@/shared/data/product-photos";
import { cn } from "@/shared/utils";

interface PhotoProps {
  slug?: string;
  src?: string;
  alt?: string;
  className?: string;
  priority?: boolean;
  onError?: () => void;
}

/**
 * Displays a catalog packshot, retaining the API image for unknown slugs.
 * @param props Product slug, fallback URL, alternative text, style and optional loading priority.
 * @returns A responsive product image or missing-image icon.
 * @example <ProductPhoto slug={product.slug} src={product.image_url} />
 */
export function ProductPhoto({ slug, src, alt = "", className, priority, onError }: PhotoProps) {
  const photo = slug && Object.hasOwn(productPhotos, slug) ? productPhotos[slug] : undefined;
  const url = photo ? `/images/products/${photo.sku}.webp` : src;
  if (!url) return <ImageNotFound01Icon aria-label="لا توجد صورة" className="m-auto size-9 text-muted" />;

  return (
    <Image src={url} alt={alt} width={780} height={780} priority={priority} unoptimized
      onError={onError}
      data-white-backdrop={photo ? photo.whiteBackdrop : true}
      className={cn("product-photo size-full", className)} />
  );
}
