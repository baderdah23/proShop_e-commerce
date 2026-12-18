"use client";

import Link from "next/link";
import { Button } from "@/shared/components/Button";
import { useFormSubmit } from "@/shared/hooks/useFormSubmit";
import type { FormEvent } from "react";
import { toast } from "@/shared/components/Toast";
import { LoginSchema } from "@/validations/auth/auth.schema";
import { clientFetch } from "@/lib/api/client";
import { useRouter } from "next/navigation";
import { BrandMark } from "@/shared/components/BrandMark";
import { ArrowRight02Icon } from "hugeicons-react";
import { EmailField, PasswordField, useAuth } from "@/features/auth";

export default function LoginPage() {
  const router = useRouter();
  const auth = useAuth();
  const { submit } = useFormSubmit({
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
    <main className="grid min-h-dvh lg:grid-cols-2">
      <div className="flex flex-col px-6 py-7 sm:px-12 lg:py-10">
        <header className="flex items-center justify-between gap-3">
          <BrandMark />
          <Link href="/" className="flex items-center gap-2 text-xs font-bold text-muted hover:text-spice sm:text-sm">
            <ArrowRight02Icon size={17} aria-hidden /> العودة للمتجر
          </Link>
        </header>
        <section className="mx-auto my-auto w-full max-w-[410px] py-12">
          <h1 className="page-title">تسجيل الدخول</h1>
          <p className="mt-3 text-sm leading-7 text-muted">ادخل لحسابك لمتابعة طلباتك ومنتجاتك المفضلة.</p>
          <LoginForm onSubmit={handleSubmit} />
          <p className="mt-8 border-t border-line pt-6 text-center text-sm text-muted">
            ليس لديك حساب؟{" "}
            <Link href="/signup" className="font-bold text-spice hover:underline">أنشئ حساباً جديداً</Link>
          </p>
        </section>
      </div>
      <div aria-hidden className="m-5 ms-0 hidden rounded-3xl bg-orange bg-[url('/images/hero/orange.webp')] bg-cover bg-[position:12%_center] lg:block" />
    </main>
  );
}

function LoginForm({ onSubmit }: { onSubmit: (event: FormEvent<HTMLFormElement>) => void }) {
  return (
    <form onSubmit={onSubmit} className="mt-8 space-y-5">
      <EmailField />
      <PasswordField />
      <Link href="/forgot-password" className="block w-fit text-sm font-semibold text-spice hover:underline">
        نسيت كلمة المرور؟
      </Link>
      <Button type="submit" size="lg" className="w-full">تسجيل الدخول</Button>
    </form>
  );
}
