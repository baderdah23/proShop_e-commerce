import React from "react";
import { cn } from "@/shared/utils";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
  inputId?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, icon, inputId, className, ...props }, ref) => {
    const generatedId = React.useId();
    const id = props.id ?? inputId ?? generatedId;
    return (
      <div className="flex w-full flex-col gap-2 text-start">
        {label && (
          <label
            htmlFor={id}
            className="text-sm font-bold text-ink/75"
          >
            {label}
          </label>
        )}
        <div className="relative flex items-center">
          {icon && (
            <div className="pointer-events-none absolute start-4 flex items-center justify-center text-muted">
              {icon}
            </div>
          )}
          <input
            id={id}
            ref={ref}
            className={cn(
              "h-12 w-full rounded-xl border border-line bg-paper px-4 text-[15px] text-ink outline-none transition-all placeholder:text-muted",
              "hover:border-ink/20 focus:border-spice focus:bg-surface focus:ring-4 focus:ring-peach",
              icon && "ps-11",
              error && "border-red-700 bg-red-50",
              className,
            )}
            {...props}
          />
        </div>
        {error && <p className="text-xs font-semibold text-red-800">{error}</p>}
      </div>
    );
  },
);

Input.displayName = "Input";
