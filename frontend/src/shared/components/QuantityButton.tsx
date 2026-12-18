import { Add01Icon, MinusSignIcon } from "hugeicons-react";

export function QuantityButton({ increase = false }: { increase?: boolean }) {
  const Icon = increase ? Add01Icon : MinusSignIcon;
  return (
    <button
      type="button"
      aria-label={increase ? "زيادة الكمية" : "تقليل الكمية"}
      className="grid size-10 place-items-center rounded-lg text-ink transition-colors hover:bg-surface"
    >
      <Icon size={16} aria-hidden />
    </button>
  );
}
