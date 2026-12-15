import Link from "next/link";
import { Navbar } from "@/shared/components/Navbar";
import { Footer } from "@/shared/components/Footer";
import { ProductCard } from "@/features/products/components/ProductCard";
import { getCatalogProducts } from "@/features/products";
import { fetchOrFallback } from "@/lib/api/fetch-or-fallback";
import type { Brand, Category } from "@/shared/types";
import { ArrowRight01Icon, FilterIcon, Search01Icon } from "hugeicons-react";

const PAGE_SIZE = 18;

type SearchParams = Record<string, string | string[] | undefined>;

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const page = Math.max(1, Number.parseInt(firstValue(params.page), 10) || 1);
  const search = firstValue(params.search).trim();
  const sort = firstValue(params.sort) || "newest";
  const category = firstValue(params.category);
  const brand = firstValue(params.brand);
  const query = new URLSearchParams();

  query.set("limit", String(PAGE_SIZE));
  query.set("page", String(page));
  query.set("sort", sort);

  if (search) query.set("search", search);
  if (category) query.set("category", category);
  if (brand) query.set("brand", brand);

  const [productsRes, categoriesRes, brandsRes] = await Promise.all([
    getCatalogProducts(query).catch((error: unknown) => {
      console.error("Catalog request failed", error);
      return null;
    }),
    fetchOrFallback<{ categories: Category[] } | null>("categories", null),
    fetchOrFallback<{ brands: Brand[] } | null>("brands", null),
  ]);

  const products = productsRes?.products ?? [];
  const total = productsRes?.total ?? products.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const categories = categoriesRes?.categories ?? [];
  const brands = brandsRes?.brands ?? [];

  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <Navbar />
      <main className="shell flex-1 py-10 sm:py-12">
        <header className="mb-9 border-b border-line pb-8">
          <div className="mb-4 flex items-center gap-2.5">
            <span className="size-1.5 rounded-full bg-ink" />
            <span className="eyebrow text-ink">Catalogue / 01</span>
          </div>
          <h1 className="text-[30px] font-black leading-[1.15] text-ink [overflow-wrap:anywhere] sm:text-[44px]">
            {search ? (
              <>
                نتائج البحث عن <bdi>«{search}»</bdi>
              </>
            ) : (
              "كافة المنتجات والعتاد"
            )}
          </h1>
          {productsRes && (
            <p className="mt-3 text-[13px] leading-6 text-muted">
              <b className="font-latin text-ink">{total}</b> منتج
            </p>
          )}
        </header>

        <div className="grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-8">
          <aside className="lg:sticky lg:top-6 lg:h-fit">
            <div className="relative overflow-hidden rounded-xl border border-line bg-surface p-5">
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-0.5 bg-ink"
              />
              <div className="flex items-center justify-between border-b border-line pb-4">
                <span className="flex items-center gap-2.5 text-[13px] font-black text-ink">
                  <span className="grid size-8 place-items-center rounded-lg bg-ink text-white">
                    <FilterIcon size={15} />
                  </span>
                  تصفية النتائج
                </span>
                <Link
                  href="/products"
                  className="text-[11px] font-bold text-muted hover:text-ink"
                >
                  إعادة ضبط
                </Link>
              </div>
              <div className="mt-5 space-y-6">
                <FilterList
                  field="category"
                  params={params}
                  title="القسم"
                  items={categories.map((entry) => ({
                    id: entry.category_id,
                    label:
                      entry.category_name_ar ||
                      entry.category_name_en ||
                      entry.name_ar ||
                      entry.name_en ||
                      "",
                  }))}
                />
                <FilterList
                  field="brand"
                  params={params}
                  title="العلامة التجارية"
                  items={brands.map((entry) => ({
                    id: entry.brand_id,
                    label: entry.name || "",
                  }))}
                />
              </div>
            </div>
          </aside>
          <div className="min-w-0 space-y-6">
            <form
              action="/products"
              className="grid gap-3 rounded-xl border border-line bg-surface p-3 sm:grid-cols-[minmax(0,1fr)_auto_auto]"
            >
              <input type="hidden" name="category" value={category} />
              <input type="hidden" name="brand" value={brand} />
              <div className="relative w-full sm:flex-1">
                <Search01Icon
                  size={16}
                  className="absolute start-3 top-1/2 -translate-y-1/2 text-muted"
                />
                <input
                  type="search"
                  name="search"
                  defaultValue={search}
                  aria-label="البحث في المنتجات"
                  placeholder="ابحث باسم المنتج"
                  className="h-11 w-full rounded-xl border border-line bg-paper ps-9 pe-3 text-[12px] text-ink outline-none transition-all placeholder:text-muted/70 focus:border-ink focus:bg-surface focus:ring-4 focus:ring-ink/10"
                />
              </div>
              <select
                className="h-11 rounded-xl border border-line bg-paper px-3 text-[12px] font-bold text-ink outline-none transition-colors focus:border-ink focus:bg-surface"
                name="sort"
                defaultValue={sort}
                aria-label="ترتيب المنتجات"
              >
                <option value="newest">الأحدث</option>
                <option value="price_asc">السعر: من الأقل للأعلى</option>
                <option value="price_desc">السعر: من الأعلى للأقل</option>
                <option value="oldest">الأقدم</option>
              </select>
              <button className="action-primary h-11 px-5 text-sm font-bold">
                تطبيق
              </button>
            </form>
            {products.length > 0 ? (
              <div className="grid grid-cols-2 gap-x-4 gap-y-7 xl:grid-cols-3">
                {products.map((product) => (
                  <ProductCard key={product.product_id} product={product} />
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-line bg-surface px-6 py-16 text-center">
                <span className="mx-auto mb-4 grid size-11 place-items-center rounded-xl bg-paper text-ink">
                  <Search01Icon size={20} />
                </span>
                <p className="text-[14px] font-black text-ink">
                  {productsRes
                    ? "لم نجد منتجات مطابقة"
                    : "تعذّر تحميل المنتجات. أعد المحاولة بعد قليل."}
                </p>
              </div>
            )}

            <Pagination
              currentPage={page}
              totalPages={totalPages}
              params={params}
            />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function firstValue(value: SearchParams[string]): string {
  return (Array.isArray(value) ? value[0] : value) ?? "";
}

function buildPageHref(pageNumber: number, params: SearchParams): string {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    const current = firstValue(value);
    if (current) query.set(key, current);
  });
  query.set("page", String(pageNumber));
  return `/products?${query.toString()}`;
}

function visiblePages(currentPage: number, totalPages: number): number[] {
  const maxVisible = 5;
  const start = Math.max(
    1,
    Math.min(currentPage - 2, totalPages - maxVisible + 1),
  );
  const count = Math.min(maxVisible, totalPages);
  return Array.from({ length: count }, (_, index) => start + index);
}

function Pagination({
  currentPage,
  totalPages,
  params,
}: {
  currentPage: number;
  totalPages: number;
  params: SearchParams;
}) {
  if (totalPages <= 1) return null;

  return (
    <nav
      aria-label="التنقل بين صفحات المنتجات"
      className="flex flex-wrap items-center justify-center gap-2 pt-6"
    >
      {currentPage > 1 ? (
        <Link
          href={buildPageHref(currentPage - 1, params)}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-line bg-surface px-3 text-[12px] font-bold text-muted shadow-sm transition-colors hover:border-ink hover:text-ink"
        >
          <ArrowRight01Icon size={14} />
          السابق
        </Link>
      ) : (
        <span
          aria-disabled="true"
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-line bg-paper px-3 text-[12px] font-bold text-muted/50"
        >
          <ArrowRight01Icon size={14} />
          السابق
        </span>
      )}

      {visiblePages(currentPage, totalPages).map((pageNumber) =>
        pageNumber === currentPage ? (
          <span
            key={pageNumber}
            aria-current="page"
            className="inline-flex h-10 min-w-10 items-center justify-center rounded-lg bg-ink px-2 font-latin text-[12px] font-bold text-white"
          >
            {pageNumber}
          </span>
        ) : (
          <Link
            key={pageNumber}
            href={buildPageHref(pageNumber, params)}
            className="inline-flex h-10 min-w-10 items-center justify-center rounded-lg border border-line bg-surface px-2 font-latin text-[12px] font-bold text-muted shadow-sm transition-colors hover:border-ink hover:text-ink"
          >
            {pageNumber}
          </Link>
        ),
      )}

      {currentPage < totalPages ? (
        <Link
          href={buildPageHref(currentPage + 1, params)}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-line bg-surface px-3 text-[12px] font-bold text-muted shadow-sm transition-colors hover:border-ink hover:text-ink"
        >
          التالي
          <ArrowRight01Icon size={14} className="rotate-180" />
        </Link>
      ) : (
        <span
          aria-disabled="true"
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-line bg-paper px-3 text-[12px] font-bold text-muted/50"
        >
          التالي
          <ArrowRight01Icon size={14} className="rotate-180" />
        </span>
      )}
    </nav>
  );
}

function FilterList({
  title,
  items,
  field,
  params,
}: {
  title: string;
  items: { id: number; label: string }[];
  field: "category" | "brand";
  params: SearchParams;
}) {
  const selected = firstValue(params[field]);
  return (
    <div>
      <h2 className="mb-3 border-b border-line pb-2 text-sm font-bold">
        {title}
      </h2>
      <div>
        {[{ id: "", label: "الكل" }, ...items].map(({ id, label }) => {
          const value = String(id);
          return (
            <Link
              key={value}
              href={buildPageHref(1, { ...params, [field]: value })}
              aria-current={value === selected ? "true" : undefined}
              className={
                value === selected
                  ? "block bg-ink px-3 py-2 text-sm text-white"
                  : "block px-3 py-2 text-sm hover:bg-paper"
              }
            >
              {label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
