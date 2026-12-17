import * as React from "react";

type HeadingLevel = "h1" | "h2" | "h3" | "h4";

interface HeadingProps {
  as?: HeadingLevel;
  size?: "display" | "section" | "card" | "sub";
  className?: string;
  children: React.ReactNode;
}

const sizeClasses: Record<NonNullable<HeadingProps["size"]>, string> = {
  display: "text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.12] tracking-[-0.012em]",
  section: "text-2xl sm:text-3xl lg:text-[2.125rem] font-semibold leading-[1.2] tracking-[-0.008em]",
  card: "text-lg sm:text-xl font-semibold leading-snug tracking-normal",
  sub: "text-base font-semibold leading-snug",
};

/** Sentence-case heading primitive enforcing consistent hierarchy and type scale. */
export function Heading({
  as = "h2",
  size = "section",
  className = "",
  children,
}: HeadingProps) {
  const Tag = as;
  return (
    <Tag className={`font-heading text-ink ${sizeClasses[size]} ${className}`}>
      {children}
    </Tag>
  );
}
