import { CheckCircle2, Lock } from "lucide-react";

const reviewAreas = [
  "Authentication, session cookies & role checks",
  "Supabase RLS policies & API authorization",
  "Exposed browser keys & dependency CVEs",
  "CSP, CORS, headers & reviewable fix PRs",
];

/** Concrete sample security report card illustrating what clients receive (no fake client data). */
export function SecurityReportPreview() {
  return (
    <div className="rounded-xl border border-border bg-surface shadow-[0_1px_2px_rgba(20,22,26,0.04)] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-alt px-6 py-4">
        <div className="flex items-center gap-2">
          <Lock className="h-4 w-4 text-brand" aria-hidden="true" />
          <span className="font-heading text-sm font-semibold text-ink">
            Sample audit finding
          </span>
        </div>
        <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 text-xs font-medium text-ink-muted">
          Redacted example
        </span>
      </div>

      <div className="p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-heading text-sm sm:text-base font-semibold text-ink">
            Missing ownership check on{" "}
            <code className="rounded bg-surface-alt px-1.5 py-0.5 text-xs font-mono text-ink">
              GET /api/invoices/[id]
            </code>
          </p>
          <span className="rounded-full border border-placeholder-border bg-placeholder-bg px-2.5 py-0.5 text-xs font-semibold text-placeholder">
            High severity
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 text-sm">
          <div>
            <p className="text-xs font-semibold text-ink">What we found</p>
            <p className="mt-1 text-ink-muted leading-relaxed">
              Any signed-in user could swap the invoice ID in the URL and read
              another customer&apos;s billing record.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold text-ink">How we closed it</p>
            <p className="mt-1 text-ink-muted leading-relaxed">
              Scoped the query to the authenticated{" "}
              <code className="rounded bg-surface-alt px-1 py-0.5 text-xs font-mono text-ink">
                session.userId
              </code>{" "}
              and added an automated cross-tenant access test.
            </p>
          </div>
        </div>

        <pre className="overflow-x-auto rounded-lg border border-border bg-paper p-3.5 text-xs font-mono text-ink leading-relaxed">
          <code>{`- const invoice = await db.invoices.findById(params.id);
+ const invoice = await db.invoices.findFirst({
+   where: { id: params.id, ownerId: session.userId },
+ });`}</code>
        </pre>

        <div className="border-t border-border pt-4">
          <p className="text-xs font-semibold text-ink">
            Full 3–5 day audit scope
          </p>
          <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {reviewAreas.map((area) => (
              <li
                key={area}
                className="flex items-start gap-2 text-xs text-ink-muted"
              >
                <CheckCircle2
                  className="mt-0.5 h-3.5 w-3.5 text-brand shrink-0"
                  aria-hidden="true"
                />
                <span>{area}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
