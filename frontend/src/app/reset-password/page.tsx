import { Button } from "@/shared/components/Button";
import { Input } from "@/shared/components/Input";
import { Navbar } from "@/shared/components/Navbar";
import { Footer } from "@/shared/components/Footer";
import { LockPasswordIcon } from "hugeicons-react";

export default function ResetPasswordPage() {
  return (
    <Shell>
      <main className="flex flex-1 items-center justify-center p-4 sm:p-6 lg:p-10">
        <div className="surface w-full max-w-4xl overflow-hidden lg:grid lg:grid-cols-[1.1fr_0.9fr]">
          <form className="space-y-6 p-8 sm:p-12">
            <div className="space-y-3">
              <span className="eyebrow inline-flex items-center gap-2 text-ink">
                <LockPasswordIcon size={14} />
                كلمة مرور جديدة
              </span>
              <h1 className="text-3xl font-black leading-tight tracking-[-0.03em] text-ink">
                إعادة تعيين كلمة المرور
              </h1>
            </div>

            <div className="space-y-4">
              <Input label="البريد الإلكتروني" type="email" required />
              <Input label="رمز التحقق" inputMode="numeric" pattern="[0-9]{6}" minLength={6} maxLength={6} required />
              <Input label="كلمة المرور الجديدة" type="password" minLength={6} required />
            </div>

            <Button type="submit" className="w-full">حفظ كلمة المرور</Button>
          </form>

          <aside className="account-photo"><p>اختر كلمة مرور قوية وفريدة لتحافظ على أمان طلباتك وبياناتك.</p></aside>
        </div>
      </main>
    </Shell>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen flex flex-col bg-paper"><Navbar />{children}<Footer /></div>;
}
