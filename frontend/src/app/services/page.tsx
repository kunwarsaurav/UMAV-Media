import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Card } from "@/components/ui/Card";
import { SecurityReportPreview } from "@/components/SecurityReportPreview";
import {
  technologyServices,
  processSteps,
  siteTypesBuilt,
} from "@/data/siteContent";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Security reviews & fixes, fixed-scope website and web app builds, dedicated engineering teams, and architecture blueprints from UMAV Media.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />

      <main id="main-content" className="flex-1">
        <Section surface="paper" className="pt-14 pb-16 md:pt-20 md:pb-24">
          <Container>
            <div className="max-w-3xl">
              <Eyebrow>Engineering &amp; security</Eyebrow>
              <Heading as="h1" size="display" className="mt-4">
                Clear services, defined turnaround, fixed scope upfront.
              </Heading>
              <p className="mt-5 max-w-[65ch] text-base sm:text-lg text-ink-muted leading-relaxed">
                Whether you need a 3–5 day security check on a live app, a full
                product build from scratch, or dedicated engineers in your repo,
                every engagement starts with a written scope and a single lead.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button
                  href="/contact"
                  variant="primary"
                  size="lg"
                  icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                >
                  Book a 15-min intro call
                </Button>
                <Button href="#security" variant="outline" size="lg">
                  Browse services
                </Button>
              </div>
            </div>
          </Container>
        </Section>

        {/* Types of sites we build — open editorial row */}
        <Section surface="alt" bordered>
          <Container>
            <div className="max-w-2xl">
              <Eyebrow>What we ship</Eyebrow>
              <Heading as="h2" size="section" className="mt-3">
                Products and sites we design, secure, and launch
              </Heading>
            </div>
            <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {siteTypesBuilt.map((item) => (
                <div key={item.type} className="border-t border-border-strong pt-5">
                  <h3 className="font-heading text-base font-semibold text-ink">
                    {item.type}
                  </h3>
                  <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </Section>

        {/* Detailed 4 Services — single clean card each without nested boxes */}
        <Section surface="paper" bordered>
          <Container>
            <div className="space-y-8">
              {technologyServices.map((service, index) => (
                <Card key={service.id} surface="white" padding="lg">
                  <div
                    id={service.id}
                    className="grid grid-cols-1 gap-8 lg:grid-cols-12 scroll-mt-24"
                  >
                    <div className="lg:col-span-5">
                      <div className="flex flex-wrap items-center gap-3 text-xs font-medium">
                        <span className="font-heading font-semibold text-brand">
                          0{index + 1}
                        </span>
                        <span className="text-brand">{service.engagement}</span>
                        <span className="text-ink-subtle">
                          &middot; {service.turnaround}
                        </span>
                      </div>
                      <Heading as="h2" size="section" className="mt-3">
                        {service.title}
                      </Heading>
                      <p className="mt-3 text-ink-muted leading-relaxed">
                        {service.summary}
                      </p>
                      <div className="mt-6">
                        <Button
                          href={`/contact?service=${service.serviceParam}`}
                          variant="outline"
                          size="sm"
                        >
                          {service.ctaLabel}
                        </Button>
                      </div>
                    </div>

                    <div className="lg:col-span-7 grid grid-cols-1 gap-8 border-t border-border pt-6 sm:grid-cols-2 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                      <div>
                        <h3 className="font-heading text-sm font-semibold text-ink">
                          What&apos;s covered
                        </h3>
                        <ul className="mt-3 space-y-2.5 text-sm text-ink-muted">
                          {service.details.map((detail) => (
                            <li key={detail} className="flex items-start gap-2">
                              <Check
                                className="mt-0.5 h-4 w-4 text-brand shrink-0"
                                aria-hidden="true"
                              />
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h3 className="font-heading text-sm font-semibold text-ink">
                          What you receive
                        </h3>
                        <p className="mt-3 text-sm text-ink-muted leading-relaxed">
                          {service.deliverables}
                        </p>
                        <p className="mt-4 text-xs text-ink-subtle">
                          Turnaround:{" "}
                          <span className="font-semibold text-ink">
                            {service.turnaround}
                          </span>
                        </p>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </Container>
        </Section>

        {/* Security Deliverable Preview */}
        <Section surface="tint" bordered>
          <Container>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <Eyebrow>Security handoff</Eyebrow>
                <Heading as="h2" size="section" className="mt-3">
                  Actionable findings, not vague warnings.
                </Heading>
                <p className="mt-4 text-ink-muted leading-relaxed">
                  Every security check finishes with a walkthrough call and a
                  written report structured around reproduction steps, impact, and
                  exact code fixes—plus a verification re-test once patches are
                  merged.
                </p>
              </div>
              <div className="lg:col-span-7">
                <SecurityReportPreview />
              </div>
            </div>
          </Container>
        </Section>

        {/* Process */}
        <Section surface="paper" bordered>
          <Container>
            <div className="max-w-2xl">
              <Eyebrow>Engagement rhythm</Eyebrow>
              <Heading as="h2" size="section" className="mt-3">
                How projects run from day one
              </Heading>
            </div>
            <ol className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {processSteps.map((item) => (
                <li
                  key={item.step}
                  className="border-t-2 border-brand/30 pt-5"
                >
                  <span className="font-heading text-xs font-semibold text-brand">
                    {item.step}
                  </span>
                  <h3 className="mt-2 font-heading text-lg font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                    {item.description}
                  </p>
                </li>
              ))}
            </ol>
          </Container>
        </Section>
      </main>

      <Footer />
    </>
  );
}
