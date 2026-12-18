import { cookies } from "next/headers";
import { FavouriteIcon } from "hugeicons-react";
import { Navbar } from "@/shared/components/Navbar";
import { Footer } from "@/shared/components/Footer";
import { WishlistCard, WishlistEmptyState } from "@/features/wishlist";
import { getServerWishlists } from "@/features/wishlist/server";

export default async function WishlistPage() {
  const sessionToken = (await cookies()).get("token")?.value;
  const items = await getServerWishlists(sessionToken);

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <Navbar />
      <main className="shell flex-1 py-10 sm:py-14">
        <div className="mb-9 flex flex-wrap items-end gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-peach text-spice">
            <FavouriteIcon size={20} />
          </span>
          <div>
            <h1 className="page-title">
              المفضلة
            </h1>
          </div>
        </div>
        {items.length === 0 ? (
          <WishlistEmptyState />
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {items.map((item) => (
              <WishlistCard key={item.wishlist_id} item={item} />
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
