import { CheckCircle2, FileText, Lock } from "lucide-react";

const auditAreas = [
  {
    area: "Authentication & session boundaries",
    detail: "Token storage, role checks, password reset & OAuth flows",
    output: "Reproduction steps + patch diff",
  },
  {
    area: "API routes & input validation",
    detail: "IDOR, rate limits, error leakage, schema enforcement",
    output: "Endpoint matrix + fix checklist",
  },
  {
    area: "Dependencies & secrets hygiene",
    detail: "Lockfile CVEs, exposed keys, client bundle inspection",
    output: "Prioritized upgrade plan",
  },
  {
    area: "Hosting, DNS & headers",
    detail: "CSP, CORS, TLS, bucket/DB access policies",
    output: "Config snippets ready to apply",
  },
];

/** Clean report-style preview illustrating what clients receive from a security check. */
export function SecurityReportPreview() {
  return (
    <div className="rounded-xl border border-border bg-surface shadow-[0_1px_2px_rgba(20,22,26,0.04)] overflow-hidden">
      <div className="flex items-center justify-between border-b border-border bg-surface-alt px-5 py-3.5">
        <div className="flex items-center gap-2">
          <Lock className="h-4 w-4 text-brand" aria-hidden="true" />
          <span className="font-heading text-sm font-semibold text-ink">
            Security review deliverable
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted">
          <FileText className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
          Markdown + walkthrough call
        </span>
      </div>

      <div className="divide-y divide-border">
        {auditAreas.map((item) => (
          <div key={item.area} className="px-5 py-4 flex flex-col gap-1.5 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
            <div className="flex items-start gap-2.5">
              <CheckCircle2
                className="mt-0.5 h-4 w-4 text-brand shrink-0"
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-semibold text-ink">{item.area}</p>
                <p className="text-xs text-ink-muted mt-0.5">{item.detail}</p>
              </div>
            </div>
            <span className="shrink-0 self-start rounded-full border border-border bg-paper px-2.5 py-0.5 text-xs font-medium text-ink-muted">
              {item.output}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
