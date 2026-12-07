"use client";

import Link from "next/link";
import { Navbar } from "@/shared/components/Navbar";
import { Footer } from "@/shared/components/Footer";
import { Button } from "@/shared/components/Button";
import { Input } from "@/shared/components/Input";
import { Mail01Icon, LockPasswordIcon, Store01Icon } from "hugeicons-react";
import { useFormSubmit } from "@/shared/hooks/useFormSubmit";
import type { FormEvent } from "react";
import { toast } from "@/shared/components/Toast";
import { LoginSchema } from "@/validations/auth/auth.schema";
import { clientFetch } from "@/lib/api/client";
import { useRouter } from "next/navigation";
import { useAuth } from "@/features/auth";

export default function LoginPage() {
  const router = useRouter();
  const auth = useAuth();
  const { error, submit } = useFormSubmit({
    successMessage: "تم تسجيل الدخول بنجاح",
    fallbackErrorMessage: "تعذر تسجيل الدخول، حاول مرة أخرى",
  });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const payload = {
      email: String(formData.get("email") ?? ""),
      password: String(formData.get("password") ?? ""),
    };

    const result = LoginSchema.safeParse(payload);

    if (!result.success) {
      toast.error(result.error.issues[0].message);
      return;
    }

    await submit(() =>
      clientFetch("auth/login", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      }),
    );

    await auth?.refetch();
    router.push("/");
  }

  return (
    <div className="min-h-screen flex flex-col bg-paper">
      <Navbar />

      <main className="flex flex-1 items-center justify-center p-4 sm:p-6 lg:p-10">
        <div className="surface w-full max-w-5xl overflow-hidden lg:grid lg:grid-cols-[1.05fr_0.95fr]">
          <div className="p-8 sm:p-12 lg:p-14">
            <div className="space-y-3">
              <span className="eyebrow inline-flex items-center gap-2 text-ink">
                <Store01Icon size={14} />
                بوابة العملاء
              </span>
              <h1 className="text-3xl font-black leading-tight tracking-[-0.03em] text-ink sm:text-4xl">
                تسجيل الدخول
              </h1>
              <p className="max-w-sm text-sm leading-relaxed text-muted">
                أدخل بيانات حسابك للوصول إلى طلباتك وسلة المشتريات
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-10 space-y-5">
              <Input
                label="البريد الإلكتروني"
                inputId="email"
                name="email"
                type="email"
                placeholder="name@example.com"
                required
                icon={<Mail01Icon size={16} />}
              />

              <Input
                label="كلمة المرور"
                inputId="password"
                name="password"
                type="password"
                placeholder="••••••••"
                required
                icon={<LockPasswordIcon size={16} />}
              />

              <Button
                variant="primary"
                size="lg"
                className="mt-2 w-full"
              >
                تسجيل الدخول
              </Button>
            </form>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6">
              <Link
                href="/forgot-password"
                className="text-sm font-bold text-ink transition-colors hover:text-black hover:underline"
              >
                نسيت كلمة المرور؟
              </Link>

              <p className="text-sm text-muted">
                ليس لديك حساب بعد؟{""}
                <Link
                  href="/signup"
                  className="font-bold text-ink transition-colors hover:text-black hover:underline"
                >
                  أنشئ حساباً جديداً
                </Link>
              </p>
            </div>
          </div>

          <aside className="account-photo"><p>منصة متكاملة لأجهزتك وطلباتك — مواصفات واضحة، ضمان معتمد، وتوصيل موثوق.</p></aside>
        </div>
      </main>

      <Footer />
    </div>
  );
}
