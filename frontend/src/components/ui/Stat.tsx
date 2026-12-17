import * as React from "react";
import { Badge } from "./Badge";

interface StatProps {
  value: string;
  label: string;
  note?: string;
  isPlaceholder?: boolean;
  className?: string;
}

/** Metric readout with clear label and optional TODO indicator for unverified figures. */
export function Stat({
  value,
  label,
  note,
  isPlaceholder = false,
  className = "",
}: StatProps) {
  return (
    <div className={`rounded-xl border border-border bg-surface p-6 ${className}`}>
      <div className="flex items-start justify-between gap-2">
        <p className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-ink">
          {value}
        </p>
        {isPlaceholder && <Badge variant="placeholder">TODO</Badge>}
      </div>
      <p className="mt-2 text-sm font-medium text-ink">{label}</p>
      {note && <p className="mt-1 text-xs text-ink-subtle">{note}</p>}
    </div>
  );
}
