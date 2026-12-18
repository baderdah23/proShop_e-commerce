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
        {/* Remove only the near-white studio backdrop at render time. Keep supplier files intact. */}
        <svg width="0" height="0" aria-hidden="true" className="absolute">
          <defs>
            <filter id="studio-cutout" colorInterpolationFilters="sRGB">
              <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  -12 -12 -12 35.02 0" />
              <feComposite in2="SourceGraphic" operator="in" />
            </filter>
          </defs>
        </svg>
        <AuthProvider>{children}</AuthProvider>
        <Toaster />
      </body>
    </html>
  );
}
