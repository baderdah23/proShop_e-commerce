"use client";

import { FavouriteIcon } from "hugeicons-react";
import { Button } from "./Button";
import { clientFetch } from "@/lib/api/client";
import { useState } from "react";
import { toast } from "./Toast";

type WishlistButtonProps = {
  productId?: string;
  initialWishlisted?: boolean;
};

const WishlistButton = ({
  productId,
  initialWishlisted,
}: WishlistButtonProps) => {
  const [isWishlisted, setIsWishlisted] = useState<boolean | undefined>(
    initialWishlisted,
  );
  const [isLoading, setIsLoading] = useState(false);

  const handleToggleWishlist = async () => {
    if (!productId) {
      toast.error("معرّف المنتج غير متوفر");
      return;
    }
    setIsLoading(true);
    try {
      await clientFetch<void>(
        isWishlisted ? `wishlists/${productId}` : "wishlists",
        {
          method: isWishlisted ? "DELETE" : "POST",
          headers: isWishlisted
            ? undefined
            : { "Content-Type": "application/json" },
          body: isWishlisted ? undefined : JSON.stringify({ productId }),
          credentials: "include",
        },
      );

      const nextState = !isWishlisted;
      setIsWishlisted(nextState);
      toast.success(
        nextState ? "تمت الإضافة إلى المفضلة" : "تمت الإزالة من المفضلة",
      );
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "حدث خطأ أثناء تحديث المفضلة",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Button
      variant={isWishlisted ? "primary" : "outline"}
      size="lg"
      isLoading={isLoading}
      aria-pressed={isWishlisted}
      aria-label={isWishlisted ? "إزالة من المفضلة" : "إضافة إلى المفضلة"}
      title={isWishlisted ? "إزالة من المفضلة" : "إضافة إلى المفضلة"}
      className={
        isWishlisted
          ? "gap-2 px-4 cursor-pointer"
          : "gap-2 px-4 cursor-pointer text-muted hover:text-ink"
      }
      onClick={handleToggleWishlist}
    >
      {!isLoading && (
        <FavouriteIcon
          size={20}
          className={isWishlisted ? "fill-current" : undefined}
        />
      )}
    </Button>
  );
};

export default WishlistButton;
