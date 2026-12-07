import Link from "next/link";
import { Button } from "@/shared/components/Button";
import { Input } from "@/shared/components/Input";
import { Navbar } from "@/shared/components/Navbar";
import { Footer } from "@/shared/components/Footer";
import { LockPasswordIcon } from "hugeicons-react";

export default function ForgotPasswordPage() {
  return (
    <Shell>
      <main className="flex flex-1 items-center justify-center p-4 sm:p-6 lg:p-10">
        <div className="surface w-full max-w-4xl overflow-hidden lg:grid lg:grid-cols-[1.1fr_0.9fr]">
          <form className="space-y-6 p-8 sm:p-12">
            <div className="space-y-3">
              <span className="eyebrow inline-flex items-center gap-2 text-ink">
                <LockPasswordIcon size={14} />
                استعادة الوصول
              </span>
              <h1 className="text-3xl font-black leading-tight tracking-[-0.03em] text-ink">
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
              className="block text-center text-sm font-bold text-ink transition-colors hover:text-black hover:underline"
            >
              العودة لتسجيل الدخول
            </Link>
          </form>

          <aside className="account-photo"><p>نرسل رمز تحقق آمن إلى بريدك المسجل لتتمكن من متابعة التسوق بثقة.</p></aside>
        </div>
      </main>
    </Shell>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen flex flex-col bg-paper"><Navbar />{children}<Footer /></div>;
}
