import * as React from "react";

interface CardProps {
  surface?: "white" | "paper" | "tint" | "alt";
  padding?: "sm" | "md" | "lg";
  className?: string;
  children: React.ReactNode;
}

const surfaceClasses = {
  white: "bg-surface",
  paper: "bg-paper",
  tint: "bg-tint",
  alt: "bg-surface-alt",
};

const paddingClasses = {
  sm: "p-5",
  md: "p-6 md:p-7",
  lg: "p-7 md:p-9",
};

/** Soft-bordered card primitive with 12px radius and subtle single-layer shadow. */
export function Card({
  surface = "white",
  padding = "md",
  className = "",
  children,
}: CardProps) {
  return (
    <div
      className={`rounded-xl border border-border shadow-[0_1px_2px_rgba(20,22,26,0.04)] ${surfaceClasses[surface]} ${paddingClasses[padding]} ${className}`}
    >
      {children}
    </div>
  );
}
