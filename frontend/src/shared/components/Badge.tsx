import type { HTMLAttributes } from "react";
import { cn } from "@/shared/utils";

const variants = {
  active: "bg-emerald-50 text-emerald-900",
  pending: "bg-peach text-spice",
  cancelled: "bg-red-50 text-red-800",
  completed: "bg-ink text-white",
  draft: "bg-paper text-muted",
};

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: keyof typeof variants;
}

export function Badge({ variant = "active", children, className, ...props }: BadgeProps) {
  return (
    <span className={cn("inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold", variants[variant], className)} {...props}>
      {children}
    </span>
  );
}
