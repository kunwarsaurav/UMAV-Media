import { CheckCircle2, Lock } from "lucide-react";

const auditAreas = [
  {
    area: "Authentication & sessions",
    detail: "Token handling, cookie flags, OAuth flows, and role permissions.",
  },
  {
    area: "API routes & validation",
    detail: "IDOR checks, rate limits, schema validation, and error leakage.",
  },
  {
    area: "Dependencies & secrets",
    detail: "Lockfile CVEs, exposed keys, and client bundle inspection.",
  },
  {
    area: "Hosting, DNS & headers",
    detail: "CSP, CORS, TLS, and storage/database access policies.",
  },
];

/** Clean report-style preview illustrating what clients receive from a security check. */
export function SecurityReportPreview() {
  return (
    <div className="rounded-xl border border-border bg-surface shadow-[0_1px_2px_rgba(20,22,26,0.04)] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-alt px-6 py-4">
        <div className="flex items-center gap-2">
          <Lock className="h-4 w-4 text-brand" aria-hidden="true" />
          <span className="font-heading text-sm font-semibold text-ink">
            What the security check covers
          </span>
        </div>
        <span className="text-xs font-medium text-ink-muted">
          Written report + walkthrough call
        </span>
      </div>

      <div className="divide-y divide-border">
        {auditAreas.map((item) => (
          <div key={item.area} className="px-6 py-4 flex items-start gap-3">
            <CheckCircle2
              className="mt-0.5 h-4 w-4 text-brand shrink-0"
              aria-hidden="true"
            />
            <div>
              <p className="text-sm font-semibold text-ink">{item.area}</p>
              <p className="mt-0.5 text-sm text-ink-muted">{item.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
