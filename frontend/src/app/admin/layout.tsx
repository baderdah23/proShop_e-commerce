import React from "react";
import { AdminSidebar } from "@/shared/components/AdminSidebar";
import { AdminHeader } from "@/shared/components/AdminHeader";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="admin-workspace h-dvh overflow-hidden flex flex-col lg:flex-row bg-paper text-ink" dir="rtl">
      <AdminSidebar />

      <div className="min-h-0 flex-1 flex flex-col min-w-0">
        <AdminHeader />
        <main className="min-w-0 min-h-0 flex-1 p-4 sm:p-8 lg:p-10 overflow-y-auto">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
