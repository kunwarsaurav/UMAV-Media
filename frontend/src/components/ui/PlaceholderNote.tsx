import * as React from "react";
import { Badge } from "./Badge";

interface PlaceholderNoteProps {
  label: string;
  description: string;
  className?: string;
}

/** Clearly marked placeholder block for content that still needs real founder/client data. */
export function PlaceholderNote({
  label,
  description,
  className = "",
}: PlaceholderNoteProps) {
  return (
    <div
      className={`rounded-xl border border-dashed border-placeholder-border bg-placeholder-bg/60 p-5 ${className}`}
    >
      <div className="flex items-center gap-2">
        <Badge variant="placeholder">TODO</Badge>
        <p className="text-sm font-semibold text-ink">{label}</p>
      </div>
      <p className="mt-2 text-sm text-ink-muted leading-relaxed">{description}</p>
    </div>
  );
}
