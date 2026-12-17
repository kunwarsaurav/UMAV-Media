import * as React from "react";

interface EyebrowProps {
  children: React.ReactNode;
  className?: string;
}

/** Quiet section kicker with a small brand indicator dot. */
export function Eyebrow({ children, className = "" }: EyebrowProps) {
  return (
    <p
      className={`inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-brand ${className}`}
    >
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 rounded-full bg-brand shrink-0"
      />
      <span>{children}</span>
    </p>
  );
}
