import * as React from "react";
import Link from "next/link";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  href?: string;
  variant?: "primary" | "secondary" | "outline" | "ghost" | "gold" | "onDark";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  icon?: React.ReactNode;
}

const variantClasses: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-brand text-white hover:bg-brand-hover border border-brand shadow-[0_1px_2px_rgba(91,33,182,0.25)]",
  secondary:
    "bg-tint text-brand-soft hover:bg-tint-strong border border-tint-strong",
  outline:
    "bg-surface text-ink border border-border-strong hover:bg-surface-alt",
  gold: "bg-gold text-night hover:bg-[#d4a645] border border-gold font-semibold",
  onDark:
    "bg-transparent text-white border border-white/30 hover:bg-white/10",
  ghost: "bg-transparent text-ink-muted hover:text-ink hover:bg-surface-alt border border-transparent",
};

const sizeClasses: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-[0.9375rem]",
};

/** Shared button/link CTA primitive with consistent light-theme contrast and focus states. */
export function Button({
  className = "",
  variant = "primary",
  size = "md",
  href,
  children,
  icon,
  type = "button",
  ...props
}: ButtonProps) {
  const combined = `inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors duration-150 cursor-pointer disabled:opacity-55 disabled:pointer-events-none ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {icon && <span className="inline-flex shrink-0">{icon}</span>}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={combined}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} className={combined} {...props}>
      {content}
    </button>
  );
}
