import Link from "next/link";
import {
  ArrowRight,
  Code2,
  Share2,
  ShieldCheck,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Stat } from "@/components/ui/Stat";
import { HeroArchitectureDiagram } from "@/components/HeroArchitectureDiagram";
import { SecurityReportPreview } from "@/components/SecurityReportPreview";
import { FaqAccordion } from "@/components/FaqAccordion";
import {
  technologyServices,
  processSteps,
  securityChecklist,
  mediaStats,
  projectPlaceholders,
  whyUmavReasons,
  homeFaqs,
} from "@/data/siteContent";

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main id="main-content" className="flex-1">
        {/* 1. HERO */}
        <Section surface="paper" className="pt-12 pb-16 md:pt-20 md:pb-24">
          <Container>
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <Eyebrow>Technology &amp; media studio</Eyebrow>
                <Heading as="h1" size="display" className="mt-4">
                  Software, security and reach, from one small team.
                </Heading>
                <p className="mt-5 max-w-[65ch] text-base sm:text-lg text-ink-muted leading-relaxed">
                  We help businesses build reliable software, embed dedicated
                  engineers, and run practical security checks—backed by an active
                  short-form media network that knows how to earn attention.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Button
                    href="/contact"
                    variant="primary"
                    size="lg"
                    icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                  >
                    Talk to us
                  </Button>
                  <Button href="/services" variant="outline" size="lg">
                    See our services
                  </Button>
                </div>

                <p className="mt-6 text-xs text-ink-subtle">
                  Software consulting &middot; Dedicated delivery teams &middot;
                  Security checks &middot; Short-form distribution
                </p>
              </div>

              <div className="lg:col-span-6">
                <HeroArchitectureDiagram />
              </div>
            </div>
          </Container>
        </Section>

        {/* 2. WHAT WE DO */}
        <Section surface="alt" bordered>
          <Container>
            <div className="max-w-2xl">
              <Eyebrow>What we do</Eyebrow>
              <Heading as="h2" size="section" className="mt-3">
                Two connected arms under one roof.
              </Heading>
              <p className="mt-3 max-w-[65ch] text-ink-muted">
                Our engineering team builds and secures the software businesses
                depend on. Our media network proves we understand distribution,
                formats, and real audiences.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              <Card surface="white" padding="lg" className="flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-tint text-brand">
                      <Code2 className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <Badge variant="brand">Primary focus</Badge>
                  </div>
                  <Heading as="h3" size="card" className="mt-5">
                    Technology
                  </Heading>
                  <p className="mt-2.5 text-sm sm:text-base text-ink-muted leading-relaxed">
                    Architecture consulting, embedded engineering teams,
                    end-to-end project delivery, and pre-launch security checks for
                    web apps and internal tools.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-border">
                  <Link
                    href="#services"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:text-brand-hover"
                  >
                    <span>Explore technology services</span>
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </Card>

              <Card surface="white" padding="lg" className="flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-tint text-brand">
                      <Share2 className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <Badge variant="neutral">Audience &amp; proof</Badge>
                  </div>
                  <Heading as="h3" size="card" className="mt-5">
                    Media
                  </Heading>
                  <p className="mt-2.5 text-sm sm:text-base text-ink-muted leading-relaxed">
                    Short-form clipping and multi-channel distribution for
                    creators, podcasts, and brands—built around regional reach
                    rather than relying on one feed.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-border">
                  <Link
                    href="#media-network"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:text-brand-hover"
                  >
                    <span>See how the media network works</span>
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </Card>
            </div>
          </Container>
        </Section>

        {/* 3. SERVICES (TECHNOLOGY) */}
        <Section id="services" surface="paper" bordered>
          <Container>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <Eyebrow>Technology services</Eyebrow>
                <Heading as="h2" size="section" className="mt-3">
                  Practical engineering, clear deliverables.
                </Heading>
                <p className="mt-3 max-w-[65ch] text-ink-muted">
                  Whether you need an outside technical review or a team to ship a
                  product from scratch, every engagement has clear scope and direct
                  access to the engineers doing the work.
                </p>
              </div>
              <Button href="/services" variant="outline" size="sm">
                Full service breakdown
              </Button>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {technologyServices.map((service) => (
                <Card
                  key={service.id}
                  surface="white"
                  padding="md"
                  className="flex flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Heading as="h3" size="card">
                        {service.title}
                      </Heading>
                      <Badge variant="brand">{service.engagement}</Badge>
                    </div>
                    <p className="mt-3 text-sm text-ink-muted leading-relaxed">
                      {service.summary}
                    </p>
                  </div>

                  <div className="mt-5 rounded-lg border border-border bg-paper p-4">
                    <p className="text-xs font-semibold text-ink">
                      What you get
                    </p>
                    <p className="mt-1 text-xs sm:text-sm text-ink-muted leading-relaxed">
                      {service.deliverables}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          </Container>
        </Section>

        {/* 4. HOW WE WORK */}
        <Section surface="alt" bordered>
          <Container>
            <div className="max-w-2xl">
              <Eyebrow>How we work</Eyebrow>
              <Heading as="h2" size="section" className="mt-3">
                Four steps, without agency overhead.
              </Heading>
            </div>

            <ol className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {processSteps.map((item) => (
                <li
                  key={item.step}
                  className="relative rounded-xl border border-border bg-surface p-6"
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

        {/* 5. SECURITY */}
        <Section id="security" surface="tint" bordered>
          <Container>
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <Eyebrow>Security checks</Eyebrow>
                <Heading as="h2" size="section" className="mt-3">
                  Calm, thorough security reviews before things break.
                </Heading>
                <p className="mt-4 max-w-[65ch] text-ink-muted leading-relaxed">
                  You do not need scare tactics or 90-page compliance boilerplate.
                  We inspect the parts of your application and infrastructure where
                  real issues actually hide, then hand your team clear steps to
                  fix them.
                </p>

                <ul className="mt-6 space-y-3">
                  {securityChecklist.map((item) => (
                    <li key={item.title} className="flex items-start gap-2.5">
                      <ShieldCheck
                        className="mt-0.5 h-4 w-4 text-brand shrink-0"
                        aria-hidden="true"
                      />
                      <div className="text-sm">
                        <span className="font-semibold text-ink">
                          {item.title}:{" "}
                        </span>
                        <span className="text-ink-muted">{item.detail}</span>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Button href="/contact?service=security" variant="primary" size="md">
                    Book a security check
                  </Button>
                  <Button href="/services#security" variant="outline" size="md">
                    Read what&apos;s covered
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-7">
                <SecurityReportPreview />
                <p className="mt-3 text-xs text-ink-muted">
                  Includes a written markdown/PDF findings report, reproducible
                  test notes, and a follow-up verification pass after fixes are
                  merged.
                </p>
              </div>
            </div>
          </Container>
        </Section>

        {/* 6. MEDIA NETWORK SUMMARY */}
        <Section id="media-network" surface="paper" bordered>
          <Container>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <Eyebrow>Media arm</Eyebrow>
                <Heading as="h2" size="section" className="mt-3">
                  Short-form clipping and distribution built for real reach.
                </Heading>
                <p className="mt-4 max-w-[65ch] text-ink-muted leading-relaxed">
                  Alongside software, we run a distribution network for creators,
                  podcasters, and brands. We take long-form streams, interviews,
                  and campaigns, edit platform-native clips, and publish them across
                  regional channels—especially across South Asian and Asian
                  audiences.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Button href="/media" variant="secondary" size="md">
                    Explore the media network
                  </Button>
                  <Link
                    href="/contact?service=media"
                    className="text-sm font-medium text-ink-muted hover:text-ink px-2 py-1"
                  >
                    Ask about a media campaign &rarr;
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {mediaStats.map((stat) => (
                  <Stat
                    key={stat.label}
                    value={stat.value}
                    label={stat.label}
                    note={stat.note}
                  />
                ))}
              </div>
            </div>
          </Container>
        </Section>

        {/* 7. WORK / PROJECTS (PLACEHOLDERS) */}
        <Section id="work" surface="alt" bordered>
          <Container>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <Eyebrow>Selected work</Eyebrow>
                <Heading as="h2" size="section" className="mt-3">
                  Client projects &amp; case studies
                </Heading>
                <p className="mt-2 max-w-[65ch] text-sm text-ink-muted">
                  Case study slots below are structured placeholders ready for
                  verified client write-ups. No invented clients or fabricated
                  metrics.
                </p>
              </div>
              <Badge variant="placeholder">TODO: Add client case studies</Badge>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {projectPlaceholders.map((project) => (
                <Card
                  key={project.id}
                  surface="white"
                  padding="md"
                  className="flex flex-col justify-between border-dashed border-placeholder-border/80"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="neutral">{project.category}</Badge>
                      <Badge variant="placeholder">TODO</Badge>
                    </div>
                    <Heading as="h3" size="card" className="mt-4">
                      {project.title}
                    </Heading>

                    <dl className="mt-5 space-y-3 text-sm">
                      <div>
                        <dt className="text-xs font-semibold text-ink">
                          Problem
                        </dt>
                        <dd className="mt-0.5 text-ink-muted leading-relaxed">
                          {project.problem}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs font-semibold text-ink">
                          What we built
                        </dt>
                        <dd className="mt-0.5 text-ink-muted leading-relaxed">
                          {project.built}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs font-semibold text-ink">
                          Outcome
                        </dt>
                        <dd className="mt-0.5 text-ink-muted leading-relaxed">
                          {project.outcome}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </Card>
              ))}
            </div>
          </Container>
        </Section>

        {/* 8. WHY UMAV */}
        <Section surface="paper" bordered>
          <Container>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <Eyebrow>Why UMAV</Eyebrow>
                <Heading as="h2" size="section" className="mt-3">
                  Built like a small studio, not a bloated agency.
                </Heading>
                <p className="mt-4 text-sm sm:text-base text-ink-muted leading-relaxed">
                  Clients come to us when they want direct answers, solid
                  engineering, and a team that treats their product like a real
                  business.
                </p>
              </div>

              <div className="lg:col-span-8 divide-y divide-border rounded-xl border border-border bg-surface">
                {whyUmavReasons.map((reason, index) => (
                  <div
                    key={reason.title}
                    className="flex flex-col gap-1.5 px-6 py-5 sm:flex-row sm:items-start sm:gap-5"
                  >
                    <span className="font-heading text-xs font-semibold text-brand mt-1 shrink-0">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="font-heading text-base font-semibold text-ink">
                        {reason.title}
                      </h3>
                      <p className="mt-1 text-sm text-ink-muted leading-relaxed max-w-[65ch]">
                        {reason.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </Section>

        {/* 9. FAQ */}
        <Section surface="alt" bordered>
          <Container>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <Eyebrow>FAQ</Eyebrow>
                <Heading as="h2" size="section" className="mt-3">
                  Common questions
                </Heading>
                <p className="mt-3 text-sm text-ink-muted leading-relaxed">
                  Straight answers on how we scope work, handle security reviews,
                  and run media campaigns.
                </p>
              </div>
              <div className="lg:col-span-8">
                <FaqAccordion items={homeFaqs} />
              </div>
            </div>
          </Container>
        </Section>

        {/* 10. CONTACT CTA BAND */}
        <Section surface="paper" bordered>
          <Container>
            <div className="rounded-xl border border-tint-strong bg-tint p-8 sm:p-12">
              <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-2xl">
                  <Eyebrow>Start a conversation</Eyebrow>
                  <Heading as="h2" size="section" className="mt-3">
                    Tell us what you&apos;re building or reviewing.
                  </Heading>
                  <p className="mt-3 max-w-[65ch] text-ink-muted leading-relaxed">
                    Need software architecture advice, dedicated engineers, a
                    pre-launch security check, or short-form distribution? Send a
                    short note and we&apos;ll reply within one business day.
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row shrink-0">
                  <Button
                    href="/contact"
                    variant="primary"
                    size="lg"
                    icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                  >
                    Talk to us
                  </Button>
                  <Button
                    href="mailto:info@umavmedia.com"
                    variant="outline"
                    size="lg"
                  >
                    info@umavmedia.com
                  </Button>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-tint-strong pt-5 text-xs text-ink-muted">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                  No obligation intro call
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                  Fixed-scope or monthly engagements
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                  Direct replies from senior leads
                </span>
              </div>
            </div>
          </Container>
        </Section>
      </main>

      <Footer />
    </>
  );
}
