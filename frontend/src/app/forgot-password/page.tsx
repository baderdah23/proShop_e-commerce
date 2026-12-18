import Link from "next/link";
import { Button } from "@/shared/components/Button";
import { Input } from "@/shared/components/Input";
import { StoreShell } from "@/shared/components/StoreShell";

export default function ForgotPasswordPage() {
  return (
    <StoreShell muted>
      <main className="flex flex-1 items-center justify-center p-4 sm:p-6 lg:p-10">
        <div className="surface w-full shadow-[0_18px_60px_-38px_rgba(54,34,10,0.22)] max-w-4xl overflow-hidden lg:grid lg:grid-cols-[1.1fr_0.9fr]">
          <form className="space-y-6 p-6 sm:p-12">
            <div className="space-y-3">
              <h1 className="page-title">
                نسيت كلمة المرور؟
              </h1>
              <p className="text-sm leading-relaxed text-muted">
                أدخل بريدك لنرسل لك رمز إعادة التعيين.
              </p>
            </div>

            <Input label="البريد الإلكتروني" type="email" required />
            <Button type="submit" className="w-full">إرسال الرمز</Button>
            <Link
              href="/login"
              className="block text-center text-sm font-bold text-ink transition-colors text-spice hover:underline"
            >
              العودة لتسجيل الدخول
            </Link>
          </form>

          <aside className="account-photo"><p>نرسل رمز تحقق آمن إلى بريدك المسجل لتتمكن من متابعة التسوق بثقة.</p></aside>
        </div>
      </main>
    </StoreShell>
  );
}
