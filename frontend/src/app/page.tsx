import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Card } from "@/components/ui/Card";
import { HeroArchitectureDiagram } from "@/components/HeroArchitectureDiagram";
import { SecurityReportPreview } from "@/components/SecurityReportPreview";
import { FaqAccordion } from "@/components/FaqAccordion";
import {
  technologyServices,
  processSteps,
  mediaStats,
  homeFaqs,
} from "@/data/siteContent";

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main id="main-content" className="flex-1">
        {/* 1. HERO */}
        <Section surface="paper" className="pt-14 pb-20 md:pt-24 md:pb-28">
          <Container>
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-6">
                <Eyebrow>Kathmandu, Nepal &middot; Software, security &amp; media</Eyebrow>
                <Heading as="h1" size="display" className="mt-4">
                  We build and secure web products for startups.
                </Heading>
                <p className="mt-5 max-w-[54ch] text-base sm:text-lg text-ink-muted leading-relaxed">
                  Websites and web apps designed, shipped, and security-checked
                  by one team. We also turn long streams and podcasts into
                  short clips for creators and brands.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Button
                    href="/contact"
                    variant="primary"
                    size="lg"
                    icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                  >
                    Book a 15-min intro call
                  </Button>
                  <Button href="/services" variant="outline" size="lg">
                    See services &amp; scope
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <HeroArchitectureDiagram />
              </div>
            </div>
          </Container>
        </Section>

        {/* 3. SERVICES — 4 non-overlapping buyer offers with clear turnaround */}
        <Section id="services" surface="alt" bordered>
          <Container>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="max-w-xl">
                <Eyebrow>How you can hire us</Eyebrow>
                <Heading as="h2" size="section" className="mt-3">
                  Four clear engagements, fixed scope upfront.
                </Heading>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:text-brand-hover"
              >
                <span>Compare full scope</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
              {technologyServices.map((service) => (
                <Card
                  key={service.id}
                  surface="white"
                  padding="lg"
                  className="flex flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium">
                      <span className="text-brand">{service.engagement}</span>
                      <span className="text-ink-subtle">{service.turnaround}</span>
                    </div>
                    <Heading as="h3" size="card" className="mt-2">
                      {service.title}
                    </Heading>
                    <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
                      {service.summary}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-border flex flex-col gap-3">
                    <p className="text-xs sm:text-sm text-ink-muted">
                      <span className="font-semibold text-ink">You get: </span>
                      {service.deliverables}
                    </p>
                    <Link
                      href={`/contact?service=${service.serviceParam}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:text-brand-hover self-start"
                    >
                      <span>{service.ctaLabel}</span>
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          </Container>
        </Section>

        {/* 4. HOW WE WORK — Open horizontal timeline */}
        <Section surface="paper" bordered>
          <Container>
            <div className="max-w-xl">
              <Eyebrow>How we work</Eyebrow>
              <Heading as="h2" size="section" className="mt-3">
                One lead for your project, written scope before you pay.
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

        {/* 5. SECURITY — Concrete sample audit finding proof */}
        <Section id="security" surface="tint" bordered>
          <Container>
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <Eyebrow>Security proof</Eyebrow>
                <Heading as="h2" size="section" className="mt-3">
                  What an actual security finding looks like.
                </Heading>
                <p className="mt-4 max-w-[52ch] text-ink-muted leading-relaxed">
                  We check logins, database rules, exposed keys, and security headers, then open fix PRs and re-test every patch.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Button href="/contact?service=security" variant="primary" size="md">
                    Book a 3–5 day audit
                  </Button>
                  <Button href="/services#security" variant="outline" size="md">
                    See full audit scope
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-7">
                <SecurityReportPreview />
              </div>
            </div>
          </Container>
        </Section>

        {/* 6. MEDIA NETWORK SUMMARY — Open stat row */}
        <Section id="media-network" surface="paper" bordered>
          <Container>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <Eyebrow>Media arm</Eyebrow>
                <Heading as="h2" size="section" className="mt-3">
                  Short-form clipping and distribution built for real reach.
                </Heading>
                <p className="mt-4 max-w-[54ch] text-ink-muted leading-relaxed">
                  We turn streams, podcasts, and brand footage into vertical clips and publish them on your accounts and our network channels, with a focus on South Asian and Asian audiences.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <Button href="/media" variant="secondary" size="md">
                    Explore the media network
                  </Button>
                  <Link
                    href="/contact?service=media"
                    className="text-sm font-medium text-ink-muted hover:text-ink"
                  >
                    Ask about a campaign &rarr;
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 grid grid-cols-1 gap-8 border-t border-border pt-8 sm:grid-cols-3 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-10">
                {mediaStats.map((stat) => (
                  <div key={stat.label}>
                    <p className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-ink">
                      {stat.value}
                    </p>
                    <p className="mt-2 text-sm font-medium text-ink">
                      {stat.label}
                    </p>
                    <p className="mt-1 text-xs text-ink-subtle leading-relaxed">
                      {stat.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </Section>

        {/* 8. FAQ */}
        <Section surface="alt" bordered>
          <Container>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <Eyebrow>FAQ</Eyebrow>
                <Heading as="h2" size="section" className="mt-3">
                  Common questions
                </Heading>
              </div>
              <div className="lg:col-span-8">
                <FaqAccordion items={homeFaqs} />
              </div>
            </div>
          </Container>
        </Section>

        {/* CONTACT CTA */}
        <Section surface="paper" bordered>
          <Container>
            <div className="rounded-2xl bg-ink p-8 sm:p-12 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <h2 className="font-heading !text-white text-2xl sm:text-3xl font-semibold leading-tight tracking-tight">
                  Tell us what you&apos;re building, securing, or clipping.
                </h2>
                <p className="mt-3 text-white/75 leading-relaxed">
                  Send a short note about your app, site, or channel. We reply
                  within one business day with clear next steps.
                </p>
              </div>

              <div className="flex flex-col items-start gap-3 shrink-0 lg:items-end">
                <Button
                  href="/contact"
                  variant="outline"
                  size="lg"
                  icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                >
                  Talk to us
                </Button>
                <a
                  href="mailto:info@umavmedia.com"
                  className="text-sm text-white/75 hover:text-white"
                >
                  info@umavmedia.com
                </a>
              </div>
            </div>
          </Container>
        </Section>
      </main>

      <Footer />
    </>
  );
}
