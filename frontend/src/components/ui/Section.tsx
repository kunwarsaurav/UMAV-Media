import * as React from "react";

type SectionSurface = "paper" | "alt" | "tint" | "white";

interface SectionProps {
  id?: string;
  surface?: SectionSurface;
  bordered?: boolean;
  className?: string;
  children: React.ReactNode;
}

const surfaceClasses: Record<SectionSurface, string> = {
  paper: "bg-paper",
  alt: "bg-surface-alt",
  tint: "bg-tint",
  white: "bg-surface",
};

/** Consistent section wrapper with calibrated vertical rhythm and light surface variants. */
export function Section({
  id,
  surface = "paper",
  bordered = false,
  className = "",
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`py-20 md:py-28 ${id ? "scroll-mt-20" : ""} ${surfaceClasses[surface]} ${
        bordered ? "border-t border-border" : ""
      } ${className}`}
    >
      {children}
    </section>
  );
}
