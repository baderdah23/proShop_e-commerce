import React from "react";
import Link from "next/link";
import {
  ShoppingBag01Icon,
  Invoice01Icon,
  UserGroupIcon,
  Money01Icon,
  Ticket01Icon,
  Add01Icon,
  StarIcon,
} from "hugeicons-react";
import { Badge } from "@/shared/components/Badge";
import { formatPrice, formatDate } from "@/shared/utils";
import {
  STATIC_ORDERS,
  STATIC_PRODUCTS,
  STATIC_USERS,
} from "@/shared/data/mock-data";

export default function AdminDashboardPage() {
  const orders = STATIC_ORDERS;
  const products = STATIC_PRODUCTS;
  const totalCustomers = STATIC_USERS.filter((user) => user.role === "customer").length;

  const totalSales = orders.reduce((sum, order) => sum + Number(order.total_amount || 0), 0);
  const totalOrders = orders.length;
  const activeProducts = products.length;

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-peach p-7 rounded-3xl">
        <div>
          <h2 className="mt-2 text-[26px] font-bold leading-snug text-ink">
            مرحباً بك في لوحة تحكم المتجر
          </h2>
          <p className="mt-1.5 text-sm text-muted">
            إليك ملخص الأداء والإحصائيات المتاحة لمتجرك.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/admin/products/new" className="inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold action-primary">
            <Add01Icon size={16} /> إضافة منتج جديد
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <Metric label="إجمالي المبيعات" value={formatPrice(totalSales)} icon={Money01Icon} detail="+14.8% مقارنة بالشهر السابق" />
        <Metric label="إجمالي الطلبات" value={totalOrders + " طلب"} icon={Invoice01Icon} detail="+8.2% نمو أسبوعي" />
        <Metric label="المنتجات النشطة" value={activeProducts + " منتج"} icon={ShoppingBag01Icon} detail="متوفرة في 5 فئات رئيسية" />
        <Metric label="العملاء المسجلين" value={totalCustomers + " عميل"} icon={UserGroupIcon} detail="+24 عميل جديد هذا الأسبوع" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <RecentOrders orders={orders} />

        <DashboardShortcuts />
      </div>
    </div>
  );
}

function RecentOrders({ orders }: { orders: typeof STATIC_ORDERS }) {
  return (
    <div className="lg:col-span-2 bg-surface rounded-2xl border border-line p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-black text-base text-ink">أحدث طلبات المتجر</h3>
        </div>
        <Link href="/admin/orders" className="inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold hover:bg-paper">عرض كافة الطلبات</Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-start text-xs">
          <thead>
            <tr className="border-b border-line text-muted font-semibold">
              <th className="pb-3 text-start">رقم الطلب</th>
              <th className="pb-3 text-start">العميل</th>
              <th className="pb-3 text-start">الإجمالي</th>
              <th className="pb-3 text-start">الحالة</th>
              <th className="pb-3 text-start">التاريخ</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {orders.slice(0, 5).map((order) => (
              <tr key={order.order_id} className="hover:bg-paper/70 transition-colors">
                <td className="font-latin py-3.5 font-bold text-ink">
                  {order.order_number}
                </td>
                <td className="py-3.5">
                  <div className="font-medium text-ink">{order.customer_name}</div>
                  <div className="font-latin text-[11px] text-muted">{order.customer_email}</div>
                </td>
                <td className="font-latin py-3.5 font-extrabold tabular-nums text-ink">
                  {formatPrice(order.total_amount)}
                </td>
                <td className="py-3.5">
                  {order.status === "delivered" && <Badge variant="active">تم التوصيل</Badge>}
                  {order.status === "processing" && <Badge variant="completed">قيد التجهيز</Badge>}
                  {order.status === "pending" && <Badge variant="pending">في الانتظار</Badge>}
                  {order.status === "cancelled" && <Badge variant="cancelled">ملغي</Badge>}
                </td>
                <td className="font-latin py-3.5 text-muted">
                  {formatDate(order.created_at)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function DashboardShortcuts() {
  return (
    <div className="space-y-6">
      <div className="bg-surface rounded-2xl border border-line p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Ticket01Icon size={18} className="text-ink" />
            <h4 className="font-black text-sm text-ink">الكوبونات النشطة</h4>
          </div>
          <Link href="/admin/coupons" className="text-xs font-bold text-ink hover:text-black hover:underline">
            إدارة
          </Link>
        </div>

        <div className="space-y-3">
          <div className="p-3 rounded-xl bg-paper border border-line flex items-center justify-between">
            <div>
              <span className="font-latin font-bold text-xs text-black bg-paper px-2 py-0.5 rounded-md">
                PRO2026
              </span>
              <p className="text-[11px] text-muted mt-1">خصم 50$ مباشر | استخدام 84/500</p>
            </div>
            <Badge variant="active">فعال</Badge>
          </div>

          <div className="p-3 rounded-xl bg-paper border border-line flex items-center justify-between">
            <div>
              <span className="font-latin font-bold text-xs text-black bg-paper px-2 py-0.5 rounded-md">
                GAMER10
              </span>
              <p className="text-[11px] text-muted mt-1">خصم 10% | استخدام 142/200</p>
            </div>
            <Badge variant="active">فعال</Badge>
          </div>
        </div>
      </div>

      <div className="bg-peach rounded-3xl border border-line p-6 text-ink">
        <div className="flex items-center gap-2 text-xs font-bold text-ink mb-2">
          <StarIcon size={16} className="text-ink" />
          <span>تقييمات المتجر</span>
        </div>
        <h4 className="font-black text-base text-ink mb-1">متوسط تقييم 4.9 من 5</h4>
        <p className="text-xs text-muted leading-relaxed mb-4">
          تم تلقي 12 تقييم إيجابي جديد خلال الـ 24 ساعة الماضية.
        </p>
        <Link href="/admin/reviews" className="inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold w-full bg-paper hover:bg-ink hover:text-white">مراجعة التقييمات والتعليقات</Link>
      </div>
    </div>
  );
}

function Metric({ label, value, icon: Icon, detail }: {
  label: string;
  value: string;
  icon: typeof Money01Icon;
  detail: string;
}) {
  return (
    <div className="surface p-6">
      <div className="mb-3 flex items-center justify-between text-xs font-semibold text-muted">
        {label}
        <span className="grid size-10 place-items-center rounded-full bg-peach text-ink"><Icon size={20} /></span>
      </div>
      <p className="font-latin mb-1 text-3xl font-bold">{value}</p>
      <p className="text-xs text-muted">{detail}</p>
    </div>
  );
}
