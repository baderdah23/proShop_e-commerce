"use client";

import { ProductPhoto } from "@/shared/components/ProductPhoto";
import { productAngles, productPhotos } from "@/shared/data/product-photos";
import { useState, type ReactNode } from "react";
import type { ProductImage } from "@/shared/types";

interface ProductGalleryProps {
  images: ProductImage[];
  productName: string;
  slug?: string;
  cover?: string;
  badge?: ReactNode;
}

function gallerySource(image?: ProductImage) {
  const url = image?.image_url;
  const filename = url && Object.hasOwn(productAngles, url) ? productAngles[url] : undefined;
  return filename ? `/images/products/${filename}` : url;
}

export function ProductGallery({
  images: sourceImages,
  slug,
  cover,
  productName,
  badge,
}: ProductGalleryProps) {
  const local = slug && Object.hasOwn(productPhotos, slug) ? productPhotos[slug] : undefined;
  const [selectedId, setSelectedId] = useState<string>();
  const [unavailable, setUnavailable] = useState<string[]>([]);
  const primary = sourceImages.find((image) => image.is_primary) ?? sourceImages[0];
  const images = sourceImages.filter((image) => {
    if (image === primary) return true;
    if (unavailable.includes(image.image_id)) return false;
    return !local || !/^https?:\/\/(images\.unsplash\.com|picsum\.photos|loremflickr\.com)\//i.test(image.image_url);
  });

  if (!local && !cover && images.length === 0) {
    return (
      <div className="grid aspect-square place-items-center rounded-xl border border-dashed border-line bg-paper">
        <span className="text-[12px] font-bold text-muted">
          لا توجد صور لهذا المنتج
        </span>
      </div>
    );
  }

  const selectedImage = images.find((image) => image.image_id === selectedId) ?? primary;
  const selectedIndex = Math.max(0, images.indexOf(selectedImage));
  const isCover = selectedImage === primary;

  return (
    <div className="space-y-3.5">
      <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-3xl bg-paper p-5">
        <ProductPhoto
          slug={isCover ? slug : undefined}
          src={gallerySource(selectedImage) || cover}
          alt={`${productName} - صورة ${selectedIndex + 1}`}
          priority
          className="p-[9%]"
        />
        {badge}
        {images.length > 1 && <span dir="ltr" className="font-latin absolute bottom-4 end-4 flex items-center gap-2 rounded-lg border border-line bg-surface/90 px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] text-muted shadow-sm backdrop-blur-sm">
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full bg-ink"
          />
          {String(selectedIndex + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
        </span>}
      </div>
      {isCover && local?.illustrative && <p className="text-center text-xs text-muted">صورة توضيحية، قد تختلف تفاصيل المنتج الفعلي.</p>}

      {images.length > 1 && <div
        className="grid grid-cols-4 gap-2.5 sm:grid-cols-5"
        role="group"
        aria-label="صور المنتج"
      >
        {images.map((image, index) => {
          const isSelected = index === selectedIndex;

          return (
            <button
              key={image.image_id}
              type="button"
              aria-label={`عرض صورة المنتج ${index + 1}`}
              aria-current={isSelected}
              onClick={() => setSelectedId(image.image_id)}
              className={`relative aspect-square cursor-pointer overflow-hidden rounded-lg border-2 bg-paper transition-all duration-200 ${
                isSelected
                  ? "border-ink ring-1 ring-ink"
                  : "border-transparent hover:border-ink/30"
              }`}
            >
              <ProductPhoto
                slug={image === primary ? slug : undefined}
                src={gallerySource(image)}
                onError={image === primary ? undefined : () => setUnavailable((ids) => [...ids, image.image_id])}
                alt=""
                className="p-2"
              />
            </button>
          );
        })}
      </div>}
    </div>
  );
}
