import Link from "next/link";

/**
 * Empty state shown when the user's wishlist has no items.
 */
export function WishlistEmptyState() {
  return (
    <div className="rounded-3xl bg-paper px-4 py-16 text-center">
      <p className="mb-6 text-lg font-black text-ink">
        لا توجد عناصر في المفضلة
      </p>
      <Link
        href="/products"
        className="action-primary inline-flex px-6 py-3 text-sm font-bold"
      >
        تصفح المنتجات
      </Link>
    </div>
  );
}
