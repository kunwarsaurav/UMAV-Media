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
import { Badge } from "@/components/ui/Badge";
import { SecurityReportPreview } from "@/components/SecurityReportPreview";
import { technologyServices, processSteps, siteTypesBuilt } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Design, development, and security hardening for every kind of website and web app—company sites, SaaS products, storefronts, and portals.",
  alternates: { canonical: "/services" },
};

const serviceQueryKeys: Record<string, string> = {
  consulting: "consulting",
  outsourcing: "outsourcing",
  projects: "project",
  security: "security",
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />

      <main id="main-content" className="flex-1">
        <Section surface="paper" className="pt-12 pb-14 md:pt-18 md:pb-20">
          <Container>
            <div className="max-w-3xl">
              <Eyebrow>Technology services</Eyebrow>
              <Heading as="h1" size="display" className="mt-4">
                Every kind of site, built secure and market-ready.
              </Heading>
              <p className="mt-5 max-w-[65ch] text-base sm:text-lg text-ink-muted leading-relaxed">
                From company sites and custom storefronts to SaaS apps and
                internal portals, we design, engineer, and lock down your
                product against attackers before launch.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button
                  href="/contact"
                  variant="primary"
                  size="lg"
                  icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                >
                  Talk to us
                </Button>
                <Button href="#consulting" variant="outline" size="lg">
                  Browse services
                </Button>
              </div>
            </div>
          </Container>
        </Section>

        {/* Types of sites we build */}
        <Section surface="paper" bordered>
          <Container>
            <div className="max-w-2xl">
              <Eyebrow>Built for any format</Eyebrow>
              <Heading as="h2" size="section" className="mt-3">
                What we design, secure, and ship
              </Heading>
            </div>
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {siteTypesBuilt.map((item) => (
                <Card key={item.type} surface="white" padding="md">
                  <h3 className="font-heading text-base font-semibold text-ink">
                    {item.type}
                  </h3>
                  <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                    {item.detail}
                  </p>
                </Card>
              ))}
            </div>
          </Container>
        </Section>

        {/* Detailed 4 Services */}
        <Section surface="alt" bordered>
          <Container>
            <div className="space-y-8">
              {technologyServices.map((service, index) => (
                <Card
                  key={service.id}
                  surface="white"
                  padding="lg"
                  className="scroll-mt-24"
                >
                  <div
                    id={service.id}
                    className="grid grid-cols-1 gap-8 lg:grid-cols-12 scroll-mt-24"
                  >
                    <div className="lg:col-span-5">
                      <div className="flex items-center gap-3">
                        <span className="font-heading text-xs font-semibold text-brand">
                          0{index + 1}
                        </span>
                        <Badge variant="brand">{service.engagement}</Badge>
                      </div>
                      <Heading as="h2" size="section" className="mt-3">
                        {service.title}
                      </Heading>
                      <p className="mt-3 text-ink-muted leading-relaxed">
                        {service.summary}
                      </p>
                      <div className="mt-6">
                        <Button
                          href={`/contact?service=${serviceQueryKeys[service.id] ?? "consulting"}`}
                          variant="outline"
                          size="sm"
                        >
                          Ask about {service.title.toLowerCase()}
                        </Button>
                      </div>
                    </div>

                    <div className="lg:col-span-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:pl-4">
                      <div className="rounded-xl border border-border bg-paper p-5">
                        <h3 className="font-heading text-sm font-semibold text-ink">
                          Scope &amp; examples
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

                      <div className="rounded-xl border border-tint-strong bg-tint/50 p-5 flex flex-col justify-between">
                        <div>
                          <h3 className="font-heading text-sm font-semibold text-ink">
                            What you receive
                          </h3>
                          <p className="mt-2.5 text-sm text-ink-muted leading-relaxed">
                            {service.deliverables}
                          </p>
                        </div>
                        <div className="mt-5 border-t border-tint-strong pt-3 text-xs text-ink-muted">
                          Typical format:{" "}
                          <span className="font-semibold text-ink">
                            {service.engagement}
                          </span>
                        </div>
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
                  exact remediation—plus a re-check after your team deploys fixes.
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
            <ol className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {processSteps.map((item) => (
                <li
                  key={item.step}
                  className="rounded-xl border border-border bg-surface p-6"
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
