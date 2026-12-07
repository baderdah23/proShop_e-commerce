"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  DashboardCircleIcon,
  ShoppingBag01Icon,
  Folder01Icon,
  Invoice01Icon,
  Ticket01Icon,
  StarIcon,
  UserGroupIcon,
  Logout01Icon,
  Store01Icon,
} from "hugeicons-react";
import { cn } from "@/shared/utils";

const navigationItems = [
  { name: "نظرة عامة", href: "/admin", icon: DashboardCircleIcon },
  { name: "المنتجات", href: "/admin/products", icon: ShoppingBag01Icon },
  { name: "الفئات والماركات", href: "/admin/categories", icon: Folder01Icon },
  { name: "الطلبات والمبيعات", href: "/admin/orders", icon: Invoice01Icon },
  { name: "كوبونات الخصم", href: "/admin/coupons", icon: Ticket01Icon },
  { name: "التقييمات", href: "/admin/reviews", icon: StarIcon },
  { name: "العملاء", href: "/admin/customers", icon: UserGroupIcon },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-full lg:w-64 lg:min-h-screen bg-surface border-e border-line flex flex-col justify-between shrink-0 select-none z-30">
      <div>
        {/* Brand / Logo */}
        <div className="px-5 py-3 lg:p-6 flex items-center gap-3 border-b border-line">
          <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-ink text-white">
            <Store01Icon size={22} className="text-white" />
          </div>
          <div>
            <h1 className="text-ink font-bold text-base tracking-tight">
              برو ستور
            </h1>
            <span className="text-[11px] font-semibold text-muted bg-paper px-2.5 py-0.5 rounded-full inline-block mt-0.5 border border-line">
              لوحة الإدارة
            </span>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex gap-1 overflow-x-auto p-2 lg:block lg:space-y-1.5 lg:p-4">
          {navigationItems.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/admin" && pathname.startsWith(item.href));
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative flex shrink-0 items-center gap-3.5 px-4 py-3 rounded-xl text-sm transition-all duration-200",
                  "before:absolute before:inset-y-2 before:start-0 before:w-[3px] before:rounded-full before:content-['']",
                  isActive
                    ? "bg-paper text-ink font-bold before:bg-ink"
                    : "text-muted hover:bg-paper hover:text-ink font-medium before:bg-transparent",
                )}
              >
                <Icon size={20} className={isActive ? "text-ink" : "text-muted"} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom Actions */}
      <div className="flex items-center border-t border-line px-3 lg:block lg:space-y-1 lg:p-4">
        <Link
          href="/"
          className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs text-muted hover:bg-paper hover:text-ink transition-colors"
        >
          <Store01Icon size={18} className="text-muted" />
          <span>العودة إلى المتجر الرئيسي</span>
        </Link>
        <button
          type="button"
          className="flex items-center gap-3 lg:w-full px-4 py-2.5 rounded-xl text-xs text-ink hover:bg-ink/10 hover:text-ink transition-colors cursor-pointer"
        >
          <Logout01Icon size={18} className="text-ink" />
          <span>تسجيل خروج الأدمن</span>
        </button>
      </div>
    </aside>
  );
}
