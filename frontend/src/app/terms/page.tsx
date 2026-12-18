import React from "react";
import { Navbar } from "@/shared/components/Navbar";
import { Footer } from "@/shared/components/Footer";
import { File01Icon } from "hugeicons-react";

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-paper">
      <Navbar />

      <main className="flex-1 shell py-8 sm:py-14">
        <div className="mx-auto max-w-4xl">
          <header className="rounded-3xl bg-peach p-6 sm:p-10">
            <div className="flex items-start gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-orange text-ink">
                <File01Icon size={24} />
              </span>
              <div>
                <h1 className="page-title">
                  شروط وأحكام الاستخدام والضمان
                </h1>
                <p className="mt-3 text-sm text-muted">سارية على كافة المشتريات والتجميعات</p>
              </div>
            </div>
          </header>

          <div className="surface mt-5 p-6 sm:p-10">
            <div className="divide-y divide-line">
              <section className="py-8 first:pt-0 last:pb-0">
                <h2 className="text-xl font-black text-ink">
                  1. شروط الضمان والاستبدال
                </h2>
                <p className="mt-4 max-w-2xl text-sm leading-8 text-muted sm:text-[15px]">
                  تتمتع جميع المنتجات الإلكترونية وقطع الهاردوير بضمان صيانة واستبدال رسمي يتراوح بين 12 إلى 36 شهراً ضد عيوب الصناعة من تاريخ استلام الطلب.
                </p>
              </section>

              <section className="py-8 first:pt-0 last:pb-0">
                <h2 className="text-xl font-black text-ink">
                  2. سياسة الشحن والتوصيل
                </h2>
                <p className="mt-4 max-w-2xl text-sm leading-8 text-muted sm:text-[15px]">
                  يتم تجهيز وشحن الطلبات خلال 24 ساعة من تأكيد الدفع، وتستغرق مدة التوصيل بين يومين إلى 4 أيام عمل حسب المدينة وموقع العميل.
                </p>
              </section>

              <section className="py-8 first:pt-0 last:pb-0">
                <h2 className="text-xl font-black text-ink">
                  3. الإلغاء والاسترجاع
                </h2>
                <p className="mt-4 max-w-2xl text-sm leading-8 text-muted sm:text-[15px]">
                  يحق للعميل إرجاع المنتج غير المفتوح وفي حالته الأصلية خلال 7 أيام من تاريخ الاستلام، مع استرداد كامل المبلغ المدفوع.
                </p>
              </section>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
