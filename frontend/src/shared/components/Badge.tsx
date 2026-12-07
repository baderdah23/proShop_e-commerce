import type { HTMLAttributes } from "react";
import { cn } from "@/shared/utils";

const variants = {
  active: "border-ink text-ink",
  pending: "border-dashed border-ink text-ink",
  cancelled: "border-line bg-paper text-muted",
  completed: "border-ink bg-ink text-white",
  draft: "border-dotted border-line text-muted",
};

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: keyof typeof variants;
}

export function Badge({ variant = "active", children, className, ...props }: BadgeProps) {
  return (
    <span className={cn("inline-flex items-center border px-2.5 py-1 text-xs font-semibold", variants[variant], className)} {...props}>
      {children}
    </span>
  );
}
