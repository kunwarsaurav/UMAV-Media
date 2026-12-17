import { Suspense } from "react";
import type { Metadata } from "next";
import { Mail, Clock, ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Card } from "@/components/ui/Card";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Talk to UMAV Media about software consulting, dedicated engineering teams, project delivery, security checks, or short-form media distribution.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <main id="main-content" className="flex-1">
        <Section surface="paper" className="pt-12 pb-20 md:pt-18 md:pb-24">
          <Container>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <Eyebrow>Contact</Eyebrow>
                <Heading as="h1" size="display" className="mt-4">
                  Tell us what you need help with.
                </Heading>
                <p className="mt-4 max-w-[65ch] text-base text-ink-muted leading-relaxed">
                  Share a quick summary of your product, engineering gap,
                  security check, or media campaign. A senior team member reads
                  every message and replies directly.
                </p>

                <div className="mt-8 space-y-4">
                  <Card surface="white" padding="sm" className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 text-brand shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold text-ink">
                        Direct email
                      </p>
                      <a
                        href="mailto:info@umavmedia.com"
                        className="text-sm font-medium text-brand hover:underline"
                      >
                        info@umavmedia.com
                      </a>
                    </div>
                  </Card>

                  <Card surface="white" padding="sm" className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 text-brand shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold text-ink">
                        Response time
                      </p>
                      <p className="text-sm text-ink-muted">
                        Usually within one business day.
                      </p>
                    </div>
                  </Card>

                  <Card surface="white" padding="sm" className="flex items-start gap-3">
                    <ShieldCheck className="mt-0.5 h-4 w-4 text-brand shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold text-ink">
                        Confidentiality
                      </p>
                      <p className="text-sm text-ink-muted">
                        Happy to sign a mutual NDA before reviewing repositories
                        or internal specs.
                      </p>
                    </div>
                  </Card>
                </div>
              </div>

              <div className="lg:col-span-7">
                <Suspense
                  fallback={
                    <div className="rounded-xl border border-border bg-surface p-8 text-sm text-ink-muted">
                      Loading form...
                    </div>
                  }
                >
                  <ContactForm />
                </Suspense>
              </div>
            </div>
          </Container>
        </Section>
      </main>

      <Footer />
    </>
  );
}
