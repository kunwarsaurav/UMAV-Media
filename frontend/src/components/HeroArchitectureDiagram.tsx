import { Code2, ShieldCheck, Share2, Layers } from "lucide-react";

/** Calm architecture diagram showing how UMAV Media's technology and media arms reinforce one another. */
export function HeroArchitectureDiagram() {
  return (
    <div
      aria-label="Diagram showing UMAV Media's unified technology and media workflow"
      className="rounded-xl border border-border bg-surface p-6 shadow-[0_1px_2px_rgba(20,22,26,0.04)]"
    >
      <div className="flex items-center justify-between border-b border-border pb-4">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-brand" aria-hidden="true" />
          <span className="font-heading text-sm font-semibold text-ink">
            One team, two connected arms
          </span>
        </div>
        <span className="shrink-0 whitespace-nowrap rounded-full bg-tint px-2.5 py-0.5 text-xs font-medium text-brand-soft">
          Build + Reach
        </span>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4">
        {/* Technology Arm */}
        <div className="rounded-xl border border-border bg-paper p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-tint text-brand">
                <Code2 className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <p className="font-heading text-sm font-semibold text-ink">
                  Technology &amp; engineering
                </p>
                <p className="text-xs text-ink-subtle">Primary delivery arm</p>
              </div>
            </div>
            <span className="text-xs font-medium text-brand">Core</span>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-ink-muted">
            <div className="rounded-lg border border-border bg-surface px-3 py-2">
              Software consulting
            </div>
            <div className="rounded-lg border border-border bg-surface px-3 py-2">
              Dedicated dev teams
            </div>
            <div className="rounded-lg border border-border bg-surface px-3 py-2">
              End-to-end projects
            </div>
            <div className="rounded-lg border border-border bg-surface px-3 py-2 flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-brand shrink-0" aria-hidden="true" />
              <span>Security checks</span>
            </div>
          </div>
        </div>

        {/* Connector */}
        <div className="flex items-center justify-center gap-3 text-xs text-ink-subtle">
          <span className="h-px flex-1 bg-border" aria-hidden="true" />
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 font-medium text-ink-muted">
            <Layers className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
            Shared product &amp; audience feedback
          </span>
          <span className="h-px flex-1 bg-border" aria-hidden="true" />
        </div>

        {/* Media Arm */}
        <div className="rounded-xl border border-tint-strong bg-tint/55 p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface text-brand border border-tint-strong">
                <Share2 className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <p className="font-heading text-sm font-semibold text-ink">
                  Media &amp; distribution network
                </p>
                <p className="text-xs text-ink-muted">
                  Proof of growth &amp; reach
                </p>
              </div>
            </div>
            <span className="text-xs font-medium text-brand-soft">60M+ views</span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 text-xs text-ink-muted">
            <div className="rounded-lg border border-tint-strong bg-surface px-2.5 py-2 text-center">
              Long-form clipping
            </div>
            <div className="rounded-lg border border-tint-strong bg-surface px-2.5 py-2 text-center">
              1,000+ channels
            </div>
            <div className="rounded-lg border border-tint-strong bg-surface px-2.5 py-2 text-center">
              Regional reach
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
