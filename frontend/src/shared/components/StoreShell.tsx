import type { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

export function StoreShell({ children, muted = false }: { children: ReactNode; muted?: boolean }) {
  return (
    <div className={`flex min-h-screen flex-col ${muted ? "bg-paper" : "bg-surface"}`}>
      <Navbar />
      {children}
      <Footer />
    </div>
  );
}
