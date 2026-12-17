import * as React from "react";

interface BadgeProps {
  variant?: "neutral" | "brand" | "placeholder";
  className?: string;
  children: React.ReactNode;
}

const variantClasses = {
  neutral: "bg-surface-alt text-ink-muted border-border",
  brand: "bg-tint text-brand-soft border-tint-strong",
  placeholder:
    "bg-placeholder-bg text-placeholder border-placeholder-border font-semibold",
};

/** Pill badge used for engagement shapes, tags, and explicit TODO markers. */
export function Badge({
  variant = "neutral",
  className = "",
  children,
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-medium ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
