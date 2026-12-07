import Link from "next/link";
import {
  Shield01Icon,
  DeliveryTruck01Icon,
  CustomerSupportIcon,
  DiamondIcon,
  CreditCardIcon,
  CheckmarkCircle02Icon,
} from "hugeicons-react";
import { Navbar } from "@/shared/components/Navbar";
import { Footer } from "@/shared/components/Footer";
import { ProductCard } from "@/features/products/components/ProductCard";
import { HeroSlider } from "@/features/home";
import { SectionHeading } from "@/shared/components/SectionHeading";
import {
  SiAmd,
  SiNvidia,
  SiSamsung,
  SiHonor,
  SiApple,
  SiXiaomi,
  SiRedragon,
  SiRazer,
  SiStripe,
} from "react-icons/si";
import { fetchOrFallback } from "@/lib/api/fetch-or-fallback";
import { STATIC_CATEGORIES, STATIC_PRODUCTS } from "@/shared/data/mock-data";
import type { Product } from "@/shared/types";

type SubCategories = {
  sub_category_id: number;
  name_ar: string;
  name_en: string;
  slug: string;
};

type Category = {
  category_id: number;
  category_name_ar: string;
  category_name_en: string;
  category_slug: string;
  image_url: string;
  subcategories: SubCategories[];
};

type ProductsResponse = { success: boolean; products: Product[] };
type CategoriesResponse = { success: boolean; categories: Category[] };

const trustItems = [
  {
    icon: DeliveryTruck01Icon,
    title: "شحن سريع ومجاني",
    detail: "للطلبات فوق $100 مع تتبع لحظي",
  },
  {
    icon: Shield01Icon,
    title: "ضمان رسمي 36 شهراً",
    detail: "استبدال مباشر ضد عيوب الصناعة",
  },
  {
    icon: DiamondIcon,
    title: "قطع أصلية 100%",
    detail: "من الوكلاء والموزعين الرسميين",
  },
  {
    icon: CustomerSupportIcon,
    title: "دعم فني متخصص",
    detail: "استشارة مجانية من خبراء التجميع",
  },
];

const promises = [
  {
    icon: CheckmarkCircle02Icon,
    title: "فحص واختبار التجميعات",
    detail: "نختبر استقرار كل بطاقة ومعالج ومزود طاقة تحت أقصى ضغط قبل التغليف والشحن.",
  },
  {
    icon: CreditCardIcon,
    title: "دفع إلكتروني محمي",
    detail: "عمليات الدفع مشفرة عبر بوابات معتمدة عالمياً مع حماية كاملة لبياناتك.",
  },
  {
    icon: Shield01Icon,
    title: "استرجاع واستبدال مرن",
    detail: "إمكانية إرجاع أو استبدال المنتج خلال 14 يوماً وفق السياسات المعتمدة.",
  },
];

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

  const partnerLogos = [
    { node: <SiAmd />, title: "AMD" },
    { node: <SiNvidia />, title: "NVIDIA" },
    { node: <SiSamsung />, title: "Samsung" },
    { node: <SiHonor />, title: "HONOR" },
    { node: <SiApple />, title: "Apple" },
    { node: <SiXiaomi />, title: "Xiaomi" },
    { node: <SiRedragon />, title: "Redragon" },
    { node: <SiRazer />, title: "Razer" },
    { node: <SiStripe />, title: "Stripe" },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        <HeroSlider />

        <section className="shell">
          <div className="grid grid-cols-2 gap-x-3 gap-y-5 border-b border-line py-5 lg:grid-cols-4">
            {trustItems.map(({ icon: Icon, title, detail }) => (
              <div key={title} className="flex items-center gap-2 sm:gap-4">
                <span className="grid size-8 shrink-0 place-items-center text-ink">
                  <Icon size={20} />
                </span>
                <div>
                  <h3 className="text-[13px] font-black text-ink">{title}</h3>
                  <p className="mt-1 text-[11px] leading-5 text-muted">{detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="shell pt-16 sm:pt-24">
          <SectionHeading
            title="وصل حديثاً"
            action={{ label: "تصفح المنتجات", href: "/products" }}
          />
          <div className="mt-9 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
            {newProducts.map((product) => (
              <ProductCard key={product.product_id} product={product} />
            ))}
          </div>
        </section>

        <section className="shell pt-16 sm:pt-24">
          <SectionHeading
            title="تسوّق حسب القسم"
            action={{ label: "كل الفئات", href: "/categories" }}
          />

          <div className="mt-9 grid grid-cols-2 gap-4 md:grid-cols-4 md:grid-rows-2">
            {catData.map((cat, index) => (
              <Link
                key={cat.category_id}
                href={`/products?category=${cat.category_id}`}
                className={`group relative flex min-h-[180px] flex-col overflow-hidden rounded-xl border border-line bg-surface p-4 transition-all duration-300 hover:-translate-y-1 hover:border-ink/30 md:min-h-[200px] ${
                  index === 0 ? "col-span-2 md:row-span-2" : ""
                }`}
              >
                <div className="relative flex-1 overflow-hidden rounded-2xl bg-paper">
                  <img
                    loading="lazy"
                    src={cat.image_url}
                    alt={cat.category_name_ar || cat.category_name_en || ""}
                    className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/25 to-transparent" />
                  <span className="font-latin absolute bottom-3 start-4 text-[11px] font-bold tracking-[0.18em] text-white/80">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex items-end justify-between gap-2 px-1 pt-4">
                  <div>
                    <h3 className="text-[14px] font-black text-ink transition-colors group-hover:text-ink">
                      {cat.category_name_ar}
                    </h3>
                    <span className="font-latin mt-1 block text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
                      {cat.category_name_en}
                    </span>
                  </div>
                  <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-paper text-ink transition-colors group-hover:bg-ink group-hover:text-white">
                    <svg viewBox="0 0 20 20" className="size-4 rotate-180" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                      <path d="M4 10h12m0 0-5-5m5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="shell pt-16 sm:pt-24">
          <div className="editorial-panel relative overflow-hidden rounded-xl border border-line px-6 py-12 sm:px-12 sm:py-14">
            <div className="relative grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-ink/10 bg-surface px-3 py-1.5 text-[11px] font-bold text-ink">
                  <span className="size-1.5 rounded-full bg-ink" />
                  تخفيضات الموسم
                </div>
                <h2 className="max-w-2xl text-[30px] font-black leading-[1.2] tracking-[-0.03em] text-ink sm:text-[40px]">
                  تجميعتك تستحق عتاداً أفضل <span className="text-muted">بسعر أذكى</span>
                </h2>
                <p className="mt-4 max-w-xl text-[13px] leading-7 text-muted">
                  استخدم رمز الخصم عند إتمام الطلب، مع فحص شامل وضمان معتمد لكل قطعة.
                </p>
              </div>

              <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center lg:justify-end">
                <div className="coupon-edge min-w-44 bg-ink px-6 py-4 text-center text-white">
                  <span className="block text-[10px] font-bold">كود الخصم</span>
                  <span className="font-latin mt-1 block text-xl font-black tracking-[0.14em]">PRO2026</span>
                </div>
                <Link
                  href="/products"
                  className="action-primary inline-flex h-12 items-center gap-2 rounded-xl px-6 text-[13px] font-bold"
                >
                  تسوق العروض
                  <ArrowGlyph />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-16 border-y border-line bg-surface py-16 sm:mt-24 sm:py-20">
          <div className="shell">
            <SectionHeading
              title="الأعلى تقييماً"
              action={{ label: "كل المنتجات", href: "/products" }}
            />
            <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
              {featuredProducts.map((product) => (
                <ProductCard key={product.product_id} product={product} />
              ))}
            </div>
          </div>
        </section>

        <section className="shell py-16 sm:py-24">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-20">
            <div className="lg:col-span-5">
              <span className="eyebrow text-ink">لماذا نحن</span>
              <h2 className="mt-4 text-[30px] font-black leading-[1.25] tracking-[-0.03em] text-ink sm:text-[38px]">
                ليس مجرد متجر.
                <br />
                <span className="text-muted">شريكك في كل ترقية.</span>
              </h2>
              <div className="mt-8 space-y-0 border-t border-line">
                {promises.map(({ icon: Icon, title, detail }, index) => (
                  <div key={title} className="flex gap-5 border-b border-line py-6">
                    <span className="font-latin pt-0.5 text-[11px] font-bold text-ink">
                      0{index + 1}
                    </span>
                    <div>
                      <div className="mb-2 flex items-center gap-2.5">
                        <Icon size={17} className="text-ink" />
                        <h3 className="text-[15px] font-black text-ink">{title}</h3>
                      </div>
                      <p className="max-w-md text-[12px] leading-6 text-muted">{detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <img loading="lazy" src="/images/hero/gaming-command-premium.webp" alt="مساحة تجهيز الحواسيب" className="size-full max-h-[420px] object-cover lg:col-span-7" />
          </div>
        </section>

        <section className="shell pb-16 sm:pb-24">
          <div className="rounded-xl border border-line bg-surface px-6 py-8 sm:px-10">
            <div className="flex flex-col items-center gap-8">
              <p className="eyebrow text-center text-muted">شركاء ووكلاء معتمدون</p>
              <div className="w-full">
                <ul className="flex flex-wrap items-center justify-evenly gap-6 text-3xl" aria-label="العلامات التجارية">
                  {partnerLogos.map(({ node, title }) => <li key={title} aria-label={title}>{node}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

function ArrowGlyph() {
  return (
    <svg viewBox="0 0 20 20" className="size-4 rotate-180" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M4 10h12m0 0-5-5m5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
