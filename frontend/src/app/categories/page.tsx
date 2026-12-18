import Link from "next/link";
import { ArrowLeft02Icon } from "hugeicons-react";
import { Navbar } from "@/shared/components/Navbar";
import { Footer } from "@/shared/components/Footer";
import { ProductPhoto } from "@/shared/components/ProductPhoto";
import { fetchOrFallback } from "@/lib/api/fetch-or-fallback";
import type { Category } from "@/shared/types";
import { categoryPhoto } from "@/shared/utils/category-photo";

/** Renders the catalog department directory for GET /categories. */
export default async function CategoriesPage() {
  const response = await fetchOrFallback<{ categories: Category[] } | null>("categories?limit=100", null);
  const categories = response?.categories ?? [];

  return (
    <>
      <Navbar />
      <main className="shell flex-1 py-8 sm:py-14">
        <h1 className="page-title">تسوّق حسب القسم</h1>
        {categories.length === 0 ? (
          <p className="my-10 rounded-2xl bg-paper p-8 text-center">لا توجد تصنيفات لعرضها حالياً</p>
        ) : (
          <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-6 lg:grid-cols-4">
            {categories.map((category) => (
              <Link key={category.category_id} href={`/products?category=${category.category_id}`}
                className="group min-w-0 hover:text-spice">
                <div className="grid aspect-square place-items-center rounded-2xl bg-paper p-[14%] transition-colors group-hover:bg-peach">
                  <ProductPhoto slug={categoryPhoto(category)} src={category.image_url} className="transition-transform duration-300 group-hover:scale-105" />
                </div>
                <h2 className="mt-4 flex items-center justify-between gap-2 text-sm font-bold sm:text-xl">
                  {category.category_name_ar || category.name_ar || category.category_name_en}
                  <ArrowLeft02Icon size={18} aria-hidden className="shrink-0" />
                </h2>
                <p className="mt-1 text-xs text-muted sm:text-sm">{category.category_name_en || category.name_en}</p>
              </Link>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
