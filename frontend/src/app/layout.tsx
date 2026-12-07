import type { Metadata } from "next";
import { Toaster } from "@/shared/components/Toast";
import "./globals.css";
import { AuthProvider } from "@/features/auth";

export const metadata: Metadata = {
  title: "ProStore | متجر الأجهزة والإلكترونيات الاحترافي",
  description:
    "المتجر الرائد لقطع الكمبيوتر، الأجهزة الذكية، التجميعات الاحترافية والإكسسوارات مع أفضل العروض وضمان معتمد.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className="min-h-screen flex flex-col">
        <AuthProvider>{children}</AuthProvider>
        <Toaster />
      </body>
    </html>
  );
}
