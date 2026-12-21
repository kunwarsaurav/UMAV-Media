import { Code2, Share2, ShieldCheck } from "lucide-react";

/** Minimal, spacious diagram showing how UMAV Media's engineering and media arms work together. */
export function HeroArchitectureDiagram() {
  return (
    <div
      aria-label="Overview of UMAV Media's engineering, security, and media capabilities"
      className="rounded-xl border border-border bg-surface p-6 sm:p-8 shadow-[0_1px_2px_rgba(20,22,26,0.04)]"
    >
      <div className="flex items-center justify-between gap-4 pb-5 border-b border-border">
        <span className="font-heading text-sm font-semibold text-ink">
          What you get from one team
        </span>
        <span className="shrink-0 whitespace-nowrap rounded-full bg-tint px-3 py-0.5 text-xs font-medium text-brand-soft">
          Build + Secure + Grow
        </span>
      </div>

      <div className="mt-6 space-y-5">
        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-tint text-brand">
            <Code2 className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-heading text-sm font-semibold text-ink">
                Product builds &amp; security checks
              </p>
              <span className="text-xs font-medium text-brand">3–5 day audits</span>
            </div>
            <p className="mt-1 text-sm text-ink-muted leading-relaxed">
              Fixed-scope web apps and company sites, embedded developers, and
              pre-launch security reviews with fix PRs.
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
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-heading text-sm font-semibold text-ink">
                Short-form clipping &amp; distribution
              </p>
              <span className="text-xs text-ink-subtle">60M+ views</span>
            </div>
            <p className="mt-1 text-sm text-ink-muted leading-relaxed">
              Long streams, podcasts, and launch videos turned into vertical
              clips across 1,000+ partner channels.
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-border flex items-center gap-2.5 text-xs text-ink-muted">
          <ShieldCheck className="h-4 w-4 text-brand shrink-0" aria-hidden="true" />
          <span>Fixed scope upfront · Direct project lead · Full code &amp; content ownership.</span>
        </div>
      </div>
    </div>
  );
}
