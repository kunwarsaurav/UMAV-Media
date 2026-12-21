import { CheckCircle2, Lock } from "lucide-react";

const auditAreas = [
  {
    area: "Authentication & sessions",
    detail: "Login, password reset, cookie flags, and role/permission boundaries.",
  },
  {
    area: "Database rules & API routes",
    detail: "Supabase row-level security, IDOR checks, validation, and rate limits.",
  },
  {
    area: "Exposed keys & dependencies",
    detail: "Secrets leaked in client bundles, third-party tokens, and lockfile CVEs.",
  },
  {
    area: "Fixes & verification re-test",
    detail: "Reviewable pull requests for findings plus a re-test before launch.",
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
          Written report + fix re-test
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
