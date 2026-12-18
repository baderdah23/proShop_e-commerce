"use client";

import { FavouriteIcon } from "hugeicons-react";
import { Button } from "@/shared/components/Button";
import { useWishlistToggle } from "../hooks/useWishlistToggle";

export type WishlistButtonProps = {
  productId?: string;
  initialWishlisted?: boolean;
};

/**
 * Presentational button for toggling a product's wishlist status.
 */
export function WishlistButton({
  productId,
  initialWishlisted,
}: WishlistButtonProps) {
  const { isWishlisted, isLoading, toggle } = useWishlistToggle({
    productId,
    initialWishlisted,
  });

  return <WishlistControl selected={isWishlisted} pending={isLoading} onClick={toggle} />;
}

interface ControlProps {
  selected: boolean;
  pending: boolean;
  compact?: boolean;
  onClick: () => void;
}

export function WishlistControl({ selected, pending, compact, onClick }: ControlProps) {
  const label = selected ? "إزالة من المفضلة" : "إضافة إلى المفضلة";
  return (
    <Button
      type="button"
      variant="ghost"
      size="lg"
      isLoading={pending}
      aria-pressed={selected}
      aria-label={label}
      title={label}
      className={compact
        ? "size-10 bg-white p-0 text-spice shadow-sm hover:bg-peach hover:text-spice"
        : "size-12 border border-line bg-white p-0 text-ink hover:border-orange hover:bg-peach hover:text-spice aria-pressed:border-peach aria-pressed:bg-peach aria-pressed:text-spice"}
      onClick={onClick}
    >
      {!pending && <FavouriteIcon aria-hidden size={21} className={selected ? "fill-current" : undefined} />}
    </Button>
  );
}
