import { Button } from "@/shared/components/Button";
import { Input } from "@/shared/components/Input";
import { StoreShell } from "@/shared/components/StoreShell";

export default function ResetPasswordPage() {
  return (
    <StoreShell muted>
      <main className="flex flex-1 items-center justify-center p-4 sm:p-6 lg:p-10">
        <div className="surface w-full shadow-[0_18px_60px_-38px_rgba(54,34,10,0.22)] max-w-4xl overflow-hidden lg:grid lg:grid-cols-[1.1fr_0.9fr]">
          <form className="space-y-6 p-6 sm:p-12">
            <div className="space-y-3">
              <h1 className="page-title">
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
    </StoreShell>
  );
}
