import Link from "next/link";
import { GridViewIcon, CustomerService01Icon, Refresh01Icon, Shield01Icon, DeliveryTruck01Icon } from "hugeicons-react";
import { BrandStrip, HeroSlider } from "@/features/home";
import { ProductCard } from "@/features/products";
import { fetchOrFallback } from "@/lib/api/fetch-or-fallback";
import { Footer } from "@/shared/components/Footer";
import { Navbar } from "@/shared/components/Navbar";
import { ProductPhoto } from "@/shared/components/ProductPhoto";
import { SectionHeading } from "@/shared/components/SectionHeading";
import { STATIC_CATEGORIES, STATIC_PRODUCTS } from "@/shared/data/mock-data";
import type { Category, Product } from "@/shared/types";
import { categoryPhoto } from "@/shared/utils/category-photo";

const benefits = [
  [DeliveryTruck01Icon, "شحن مجاني", "للطلبات فوق 100 دولار"],
  [Shield01Icon, "ضمان رسمي", "على عيوب الصناعة"],
  [Refresh01Icon, "استرجاع واستبدال", "خلال 14 يوماً وفق الشروط"],
  [CustomerService01Icon, "دعم فني", "استشارات مجانية"],
] as const;

type ProductsResponse = { success: boolean; products: Product[] };
type CategoriesResponse = { success: boolean; categories: Category[] };

export default async function HomePage() {
  const [featuredProductsRes, newProductsRes, categoriesRes] =
    await Promise.all([
      fetchOrFallback<ProductsResponse | null>(
        "products?sort=rating_desc&page=1&limit=4",
        null,
      ),
      fetchOrFallback<ProductsResponse | null>(
        "products?sort=newest&page=1&limit=4",
        null,
      ),
      fetchOrFallback<CategoriesResponse | null>("categories?limit=5", null),
    ]);

  const featuredProducts =
    featuredProductsRes?.products && featuredProductsRes.products.length > 0
      ? featuredProductsRes.products
      : STATIC_PRODUCTS.slice(0, 4);

  const newProducts =
    newProductsRes?.products && newProductsRes.products.length > 0
      ? newProductsRes.products
      : STATIC_PRODUCTS.slice(4, 8);

  const catData: Category[] =
    categoriesRes?.categories && categoriesRes.categories.length > 0
      ? categoriesRes.categories
      : STATIC_CATEGORIES.map((c) => ({
          category_id: c.category_id,
          category_name_ar: c.name_ar ?? "",
          category_name_en: c.name_en ?? "",
          category_slug: c.slug ?? "",
          image_url: c.image_url,
          subcategories: [],
        }));

  return (
    <>
      <Navbar />
      <main className="shell flex-1">
        <nav aria-label="تسوّق حسب القسم" className="mb-4 flex items-center justify-between gap-2 overflow-x-auto py-2 sm:mb-5 sm:min-h-[75px] sm:justify-center sm:gap-6 lg:gap-14">
          {catData.map((category) => (
            <Link key={category.category_id} href={`/products?category=${category.category_id}`}
              className="group flex shrink-0 flex-col items-center gap-2 whitespace-nowrap text-xs hover:text-spice sm:flex-row sm:gap-3 sm:text-base">
              <ProductPhoto slug={categoryPhoto(category)} src={category.image_url} className="h-10 w-12 transition-transform group-hover:scale-110 sm:h-12 sm:w-14" />
              {(category.category_slug || category.slug) === "accessories" ? "إكسسوارات" : category.category_name_ar || category.name_ar || category.category_name_en}
            </Link>
          ))}
          <Link href="/categories" className="hidden items-center gap-3 whitespace-nowrap hover:text-spice md:flex">
            <GridViewIcon size={19} /> كل الأقسام
          </Link>
        </nav>
        <HeroSlider />
        <section className="mt-6 sm:mt-10">
          <SectionHeading title="اختيارات برو ستور" action={{ label: "تصفّح المنتجات", href: "/products" }} />
          <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-7 sm:mt-6 sm:gap-6 lg:grid-cols-4">
            {featuredProducts.map((product) => <ProductCard key={product.product_id} product={product} />)}
          </div>
        </section>
        <Link href="/terms" className="my-8 flex min-h-20 flex-wrap items-center justify-center gap-3 rounded-2xl bg-peach p-4 text-center text-sm font-bold sm:my-11 sm:min-h-24 sm:gap-5 sm:text-xl">
          <DeliveryTruck01Icon size={27} /> شحن مجاني للطلبات فوق 100 دولار
          <span className="rounded-full border border-ink px-4 py-2 text-xs sm:text-sm">شروط الشحن</span>
        </Link>
        <section>
          <SectionHeading title="وصل حديثاً" action={{ label: "عرض الكل", href: "/products?sort=newest" }} />
          <div className="mt-4 grid gap-5 sm:mt-6 lg:grid-cols-2 lg:gap-x-12">
            {newProducts.map((product) => <ProductCard key={product.product_id} product={product} compact />)}
          </div>
        </section>
        <BrandStrip />
        <ul className="mb-10 grid grid-cols-2 gap-5 lg:grid-cols-4">
          {benefits.map(([Icon, title, detail]) => (
            <li key={title} className="flex items-center gap-2 sm:justify-center sm:gap-4">
              <Icon className="size-5 shrink-0 sm:size-7" />
              <div className="text-xs sm:text-base"><b>{title}</b><p className="mt-1 text-[11px] text-muted sm:text-sm">{detail}</p></div>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </>
  );
}
