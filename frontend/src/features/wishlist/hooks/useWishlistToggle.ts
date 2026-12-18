"use client";

import { useState } from "react";
import { toast } from "@/shared/components/Toast";
import { addToWishlist, removeFromWishlist } from "../api/wishlist.client";

interface UseWishlistToggleOptions {
  productId?: string;
  initialWishlisted?: boolean;
  onSuccess?: (isWishlisted: boolean) => void;
}

/**
 * Manages wishlist toggle state, loading status, API synchronization,
 * and user feedback notifications.
 */
export function useWishlistToggle({
  productId,
  initialWishlisted = false,
  onSuccess,
}: UseWishlistToggleOptions) {
  const [isWishlisted, setIsWishlisted] = useState<boolean>(initialWishlisted);
  const [isLoading, setIsLoading] = useState(false);

  const toggle = async () => {
    if (!productId) {
      toast.error("معرّف المنتج غير متوفر");
      return;
    }

    setIsLoading(true);
    try {
      if (isWishlisted) {
        await removeFromWishlist(productId);
      } else {
        await addToWishlist(productId);
      }

      const nextState = !isWishlisted;
      setIsWishlisted(nextState);
      toast.success(
        nextState ? "تمت الإضافة إلى المفضلة" : "تمت الإزالة من المفضلة",
      );
      onSuccess?.(nextState);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "حدث خطأ أثناء تحديث المفضلة",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return {
    isWishlisted,
    isLoading,
    toggle,
  };
}
