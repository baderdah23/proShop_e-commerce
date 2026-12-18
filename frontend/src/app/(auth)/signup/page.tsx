"use client";

import Link from "next/link";
import { Navbar } from "@/shared/components/Navbar";
import { Footer } from "@/shared/components/Footer";
import { Button } from "@/shared/components/Button";
import { EmailField, PasswordField, useAuth } from "@/features/auth";
import { Input } from "@/shared/components/Input";
import { User02Icon, Call02Icon } from "hugeicons-react";
import type { FormEvent } from "react";
import SpinerLoader from "@/shared/components/SpinerLoader";
import { clientFetch } from "@/lib/api/client";
import { useFormSubmit } from "@/shared/hooks/useFormSubmit";
import { SignupSchema } from "@/validations/auth/auth.schema";
import { toast } from "@/shared/components/Toast";
import { useRouter } from "next/navigation";

interface SignupResponse {
  success: boolean;
  message: string;
}

export default function SignupPage() {
  const router = useRouter();
  const auth = useAuth();
  const { isSubmitting, error, submit } = useFormSubmit({
    successMessage: "تم إنشاء الحساب بنجاح",
    fallbackErrorMessage: "تعذر إنشاء الحساب، حاول مرة أخرى",
  });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const payload = {
      full_name: String(formData.get("full-name") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      password: String(formData.get("password") ?? ""),
    };

    const result = SignupSchema.safeParse(payload);

    if (!result.success) {
      toast.error(result.error.issues[0].message);
      return;
    }

    await submit(() =>
      clientFetch<SignupResponse>("auth/signup", {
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
        <div className="surface w-full shadow-[0_18px_60px_-38px_rgba(54,34,10,0.22)] max-w-5xl overflow-hidden lg:grid lg:grid-cols-[1.05fr_0.95fr]">
          <div className="p-6 sm:p-12 lg:p-14">
            <div className="space-y-3">
              <h1 className="page-title">
                إنشاء حساب جديد
              </h1>
              <p className="max-w-sm text-sm leading-relaxed text-muted">
                انضم إلينا للاستمتاع بأقوى العروض ومتابعة طلباتك أولاً بأول
              </p>
            </div>

            <form className="mt-9 space-y-4" onSubmit={handleSubmit}>
              <Input
                label="الاسم الكامل"
                inputId="full-name"
                name="full-name"
                placeholder="مثال: محمد أحمد"
                required
                icon={<User02Icon size={16} />}
              />

              <EmailField />

              <Input
                label="رقم الهاتف"
                inputId="phone"
                name="phone"
                type="tel"
                placeholder="+966 50 000 0000"
                required
                icon={<Call02Icon size={16} />}
              />

              <PasswordField newAccount />

              {error && (
                <p
                  role="alert"
                  className="text-sm font-semibold text-ink"
                >
                  {error}
                </p>
              )}

              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="mt-2 w-full"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
              >
                {isSubmitting ? (
                  <div className="flex items-center justify-center gap-3">
                    <SpinerLoader className="size-5 border-white" />
                    <p>جاري الانشاء</p>
                  </div>
                ) : (
                  "إنشاء الحساب"
                )}
              </Button>
            </form>

            <p className="mt-7 border-t border-line pt-6 text-center text-sm text-muted">
              لديك حساب بالفعل؟{""}
              <Link
                href="/login"
                className="font-bold text-ink transition-colors text-spice hover:underline"
              >
                تسجيل الدخول
              </Link>
            </p>
          </div>

          <aside className="account-photo"><p>حساب واحد يجمع طلباتك، كوبوناتك، وكل ما تحتاجه لمتابعة مشترياتك بثقة.</p></aside>
        </div>
      </main>

      <Footer />
    </div>
  );
}
