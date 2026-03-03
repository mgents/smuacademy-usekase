import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "navy" | "gold" | "success";
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium",
        {
          "bg-slate-100 text-slate-700": variant === "default",
          "bg-navy-500 text-white": variant === "navy",
          "bg-gold-50 text-gold-700 border border-gold-200": variant === "gold",
          "bg-success-50 text-success-600": variant === "success",
        },
        className
      )}
      {...props}
    />
  );
}
