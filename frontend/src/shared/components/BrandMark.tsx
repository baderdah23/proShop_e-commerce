import Link from "next/link";
import { cn } from "@/shared/utils";

interface BrandMarkProps {
  tone?: "dark" | "light";
  showWordmark?: boolean;
  className?: string;
}

export function BrandMark({
  tone = "dark",
  showWordmark = true,
  className,
}: BrandMarkProps) {
  const isLight = tone === "light";

  return (
    <Link href="/" className={cn("group inline-flex items-center gap-2 select-none", className)} aria-label="برو ستور - الصفحة الرئيسية">
      <span
        className={cn(
          "grid size-11 shrink-0 place-items-center rounded-xl border transition-transform duration-300 group-hover:-rotate-3",
          isLight
            ? "border-line bg-surface text-ink"
            : "border-ink bg-ink text-surface",
        )}
      >
        <svg viewBox="0 0 40 40" className="size-7" aria-hidden="true" fill="none">
          <path
            d="M11 29V11h9.2a6.4 6.4 0 0 1 0 12.8H11"
            stroke="currentColor"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="28.5" cy="28.5" r="3.3" fill="currentColor" />
        </svg>
      </span>

      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span className="font-latin text-[19px] font-extrabold tracking-[-0.04em] text-ink">
            PRO<span className="text-muted">STORE</span>
          </span>
        </span>
      )}
    </Link>
  );
}
