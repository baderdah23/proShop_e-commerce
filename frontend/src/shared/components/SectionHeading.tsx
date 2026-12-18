import Link from "next/link";
import { ArrowLeft02Icon } from "hugeicons-react";

interface SectionHeadingProps {
  title: string;
  action: { label: string; href: string };
}

/** Pairs a shelf title and its catalog link. Example: <SectionHeading title="الأحدث" action={{ label: "الكل", href: "/products" }} /> */
export function SectionHeading({ title, action }: SectionHeadingProps) {
  return (
    <div className="flex items-center justify-between gap-3">
      <h2 className="text-xl font-bold sm:text-[32px]">{title}</h2>
      <Link href={action.href} className="inline-flex min-h-11 items-center gap-2 text-xs font-semibold underline underline-offset-8 hover:text-spice sm:text-[15px]">
        {action.label}<ArrowLeft02Icon size={17} />
      </Link>
    </div>
  );
}
