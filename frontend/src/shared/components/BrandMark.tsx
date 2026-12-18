import Link from "next/link";
import { cn } from "@/shared/utils";

interface BrandMarkProps {
  tone?: "dark" | "light";
  showWordmark?: boolean;
  className?: string;
}

/** Home link with optional compact or inverted treatment. Example: <BrandMark /> */
export function BrandMark({
  tone = "dark",
  showWordmark = true,
  className,
}: BrandMarkProps) {
  const isLight = tone === "light";

  return (
    <Link href="/" dir="ltr" className={cn("inline-flex w-fit items-center gap-1.5 select-none", className)} aria-label="برو ستور - الصفحة الرئيسية">
      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-orange text-[#211e1b] sm:size-10">
        <svg viewBox="0 0 40 40" className="size-full" aria-hidden="true" fill="none">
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
        <span className={cn("text-[21px] font-extrabold tracking-[-0.04em] sm:text-[32px]", isLight ? "text-white" : "text-ink")}>ProStore</span>
      )}
    </Link>
  );
}
