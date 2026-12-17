import Link from "next/link";
import Image from "next/image";
import { Container } from "./ui/Container";

/** Site footer with company positioning, key links, and direct contact email. */
export function Footer() {
  return (
    <footer className="border-t border-border bg-surface-alt py-14">
      <Container>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <Image
                src="/logo.png"
                alt="UMAV Media logo"
                width={32}
                height={32}
                className="h-8 w-8 object-contain"
              />
              <span className="font-heading text-lg font-semibold tracking-tight text-ink">
                UMAV Media
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm text-ink-muted leading-relaxed">
              Software consulting, dedicated engineering teams, security checks,
              and short-form media distribution from one small, hands-on team.
            </p>
            <p className="mt-4 text-sm text-ink-muted">
              Direct:{" "}
              <a
                href="mailto:info@umavmedia.com"
                className="font-medium text-brand hover:underline"
              >
                info@umavmedia.com
              </a>
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-heading text-sm font-semibold text-ink">
              Company
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
              <li>
                <Link href="/services" className="hover:text-ink transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/media" className="hover:text-ink transition-colors">
                  Media network
                </Link>
              </li>
              <li>
                <Link href="/#work" className="hover:text-ink transition-colors">
                  Work
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-ink transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-ink transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-heading text-sm font-semibold text-ink">
              What we handle
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
              <li>
                <Link
                  href="/services#consulting"
                  className="hover:text-ink transition-colors"
                >
                  Software consulting &amp; audits
                </Link>
              </li>
              <li>
                <Link
                  href="/services#outsourcing"
                  className="hover:text-ink transition-colors"
                >
                  Dedicated engineering teams
                </Link>
              </li>
              <li>
                <Link
                  href="/services#projects"
                  className="hover:text-ink transition-colors"
                >
                  End-to-end project delivery
                </Link>
              </li>
              <li>
                <Link
                  href="/services#security"
                  className="hover:text-ink transition-colors"
                >
                  Application &amp; infra security checks
                </Link>
              </li>
              <li>
                <Link href="/media" className="hover:text-ink transition-colors">
                  Short-form clipping &amp; distribution
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-xs text-ink-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 UMAV Media. All rights reserved.</p>
          <p>umavmedia.com</p>
        </div>
      </Container>
    </footer>
  );
}
