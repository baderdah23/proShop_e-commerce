"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FavouriteIcon, Menu01Icon, ShoppingCart01Icon, DeliveryTruck01Icon, User02Icon, Cancel01Icon } from "hugeicons-react";
import { useAuth } from "@/features/auth";
import { BrandMark } from "./BrandMark";
import SearchBar from "./SearchBar";

/** Shared storefront navigation. <Navbar /> keeps search accessible on small screens. */
export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const user = useAuth()?.user;
  const accountLabel = user ? user.full_name || "حسابي" : "تسجيل الدخول";

  return (
    <header className="relative z-40 bg-surface">
      <div className="flex min-h-8 items-center justify-center gap-2 bg-ink py-1.5 text-xs text-white sm:text-[13px]">
        <DeliveryTruck01Icon size={17} aria-hidden /> شحن مجاني للطلبات فوق <bdi>$100</bdi>
      </div>
      <div className="shell grid grid-cols-[auto_1fr_auto] items-center gap-x-2 gap-y-3 max-[360px]:gap-x-0 py-3 md:min-h-[92px] md:grid-cols-[1fr_auto_1fr] md:gap-8 xl:gap-14">
        <button
          type="button" className="grid size-10 place-items-center md:hidden"
          aria-label={open ? "إغلاق القائمة" : "فتح القائمة"} aria-expanded={open}
          aria-controls="shop-links" onClick={() => setOpen(!open)}
        >
          {open ? <Cancel01Icon size={22} /> : <Menu01Icon size={22} />}
        </button>
        <div className="col-span-full row-start-2 md:col-span-1 md:row-start-1">
          <SearchBar onNavigate={() => setOpen(false)} />
        </div>
        <BrandMark className="max-[360px]:[&>span:last-child]:text-lg" />
        <div className="flex items-center justify-end gap-1 max-[360px]:gap-0 text-sm font-semibold sm:gap-3">
          <Link href={user ? "/account" : "/login"} aria-label={accountLabel} className="flex min-h-10 min-w-10 items-center justify-center gap-2 hover:text-spice">
            <User02Icon size={21} /><span className="hidden max-w-28 truncate lg:block">{accountLabel}</span>
          </Link>
          <Link href="/wishlist" aria-label="المفضلة" className="grid size-10 place-items-center hover:text-spice">
            <FavouriteIcon size={21} />
          </Link>
          <Link href="/cart" aria-label="سلة المشتريات" className="flex min-h-10 min-w-10 items-center justify-center gap-2 hover:text-spice">
            <ShoppingCart01Icon size={21} /><span className="hidden lg:block">السلة</span>
          </Link>
        </div>
      </div>
      <nav id="shop-links" aria-label="روابط المتجر" className={`shell justify-center gap-8 pb-4 text-sm font-semibold [&_a:hover]:text-spice ${open ? "flex" : "hidden"} ${pathname === "/" ? "md:hidden" : "md:flex"}`}>
        <Link href="/" onClick={() => setOpen(false)}>الرئيسية</Link>
        <Link href="/products" onClick={() => setOpen(false)}>كل المنتجات</Link>
        <Link href="/categories" onClick={() => setOpen(false)}>كل الأقسام</Link>
      </nav>
    </header>
  );
}
