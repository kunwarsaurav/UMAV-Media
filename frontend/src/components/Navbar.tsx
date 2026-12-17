"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Container } from "./ui/Container";
import { Button } from "./Button";

const navLinks = [
  { name: "Services", href: "/services" },
  { name: "Media network", href: "/media" },
  { name: "Work", href: "/#work" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

/** Sticky light-theme navigation bar with responsive mobile drawer. */
export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-paper/95 backdrop-blur-sm">
      <Container>
        <div className="flex h-16 items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-2.5 rounded-lg py-1 pr-2 text-ink hover:opacity-90 transition-opacity"
          >
            <Image
              src="/logo.png"
              alt="UMAV Media logo"
              width={34}
              height={34}
              priority
              className="h-8 w-8 object-contain"
            />
            <span className="font-heading text-lg font-semibold tracking-tight text-ink">
              UMAV Media
            </span>
          </Link>

          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive =
                link.href !== "/#work" && pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-medium transition-colors ${
                    isActive
                      ? "text-brand font-semibold"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center">
            <Button href="/contact" variant="primary" size="sm">
              Talk to us
            </Button>
          </div>

          <button
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-ink hover:bg-surface-alt"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-border bg-paper px-4 pb-6 pt-3"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-ink hover:bg-surface-alt"
              >
                {link.name}
              </Link>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-border">
            <Button
              href="/contact"
              variant="primary"
              size="md"
              className="w-full"
            >
              Talk to us
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}
