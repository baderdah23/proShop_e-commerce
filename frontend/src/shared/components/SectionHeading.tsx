import Link from "next/link";
import { ArrowLeft01Icon } from "hugeicons-react";

interface SectionHeadingProps {
  title: string;
  action: { label: string; href: string };
}

export function SectionHeading({ title, action }: SectionHeadingProps) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
      <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl">{title}</h2>
      <Link href={action.href} className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold hover:underline">
        {action.label}<ArrowLeft01Icon size={16} />
      </Link>
    </div>
  );
}
