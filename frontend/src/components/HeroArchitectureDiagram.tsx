import { Code2, Share2, ShieldCheck } from "lucide-react";

/** Minimal, spacious diagram showing how UMAV Media's engineering and media arms work together. */
export function HeroArchitectureDiagram() {
  return (
    <div
      aria-label="Diagram showing UMAV Media's technology and media arms working together"
      className="rounded-xl border border-border bg-surface p-6 sm:p-8 shadow-[0_1px_2px_rgba(20,22,26,0.04)]"
    >
      <div className="flex items-center justify-between gap-4 pb-5 border-b border-border">
        <span className="font-heading text-sm font-semibold text-ink">
          How the two arms connect
        </span>
        <span className="shrink-0 whitespace-nowrap rounded-full bg-tint px-3 py-0.5 text-xs font-medium text-brand-soft">
          Build + Reach
        </span>
      </div>

      <div className="mt-6 space-y-5">
        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-tint text-brand">
            <Code2 className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <p className="font-heading text-sm font-semibold text-ink">
                Technology &amp; security
              </p>
              <span className="text-xs font-medium text-brand">Primary arm</span>
            </div>
            <p className="mt-1 text-sm text-ink-muted leading-relaxed">
              Every kind of site &amp; web app—designed for market, hardened with
              security checks, and built to stay safe from attackers.
            </p>
          </div>
        </div>

        <div className="pl-5" aria-hidden="true">
          <div className="h-5 w-px bg-border-strong" />
        </div>

        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-surface-alt text-ink">
            <Share2 className="h-5 w-5 text-brand" aria-hidden="true" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <p className="font-heading text-sm font-semibold text-ink">
                Media &amp; distribution network
              </p>
              <span className="text-xs text-ink-subtle">60M+ views</span>
            </div>
            <p className="mt-1 text-sm text-ink-muted leading-relaxed">
              Short-form clipping and regional channel distribution that keeps us
              close to real audience behavior.
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-border flex items-center gap-2.5 text-xs text-ink-muted">
          <ShieldCheck className="h-4 w-4 text-brand shrink-0" aria-hidden="true" />
          <span>One senior team owning architecture, delivery, and reach.</span>
        </div>
      </div>
    </div>
  );
}
