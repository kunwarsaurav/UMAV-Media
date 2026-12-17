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
import { Badge } from "@/components/ui/Badge";
import { HeroArchitectureDiagram } from "@/components/HeroArchitectureDiagram";
import { SecurityReportPreview } from "@/components/SecurityReportPreview";
import { FaqAccordion } from "@/components/FaqAccordion";
import {
  technologyServices,
  processSteps,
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
        <Section surface="paper" className="pt-14 pb-20 md:pt-24 md:pb-28">
          <Container>
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-6">
                <Eyebrow>Technology &amp; media studio</Eyebrow>
                <Heading as="h1" size="display" className="mt-4">
                  Software, security and reach, from one small team.
                </Heading>
                <p className="mt-5 max-w-[54ch] text-base sm:text-lg text-ink-muted leading-relaxed">
                  We build and secure software for growing businesses, and run a
                  short-form media network that puts content in front of the
                  right audiences.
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
              </div>

              <div className="lg:col-span-6">
                <HeroArchitectureDiagram />
              </div>
            </div>
          </Container>
        </Section>

        {/* 2. WHAT WE DO — Open 2-column editorial split */}
        <Section surface="alt" bordered>
          <Container>
            <div className="max-w-xl">
              <Eyebrow>What we do</Eyebrow>
              <Heading as="h2" size="section" className="mt-3">
                Two connected arms under one roof.
              </Heading>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-14">
              <div className="border-t border-border-strong pt-6">
                <p className="text-xs font-semibold text-brand">Primary arm</p>
                <Heading as="h3" size="card" className="mt-2">
                  Technology &amp; engineering
                </Heading>
                <p className="mt-3 max-w-[52ch] text-sm sm:text-base text-ink-muted leading-relaxed">
                  Software consulting, embedded engineering teams, end-to-end
                  project delivery, and practical security checks for web apps
                  and internal tools.
                </p>
                <Link
                  href="#services"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:text-brand-hover"
                >
                  <span>Explore services</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="border-t border-border-strong pt-6">
                <p className="text-xs font-semibold text-ink-subtle">
                  Audience &amp; proof
                </p>
                <Heading as="h3" size="card" className="mt-2">
                  Media &amp; distribution
                </Heading>
                <p className="mt-3 max-w-[52ch] text-sm sm:text-base text-ink-muted leading-relaxed">
                  Short-form clipping and multi-channel distribution for
                  creators, podcasts, and brands—built around sustained regional
                  reach.
                </p>
                <Link
                  href="#media-network"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:text-brand-hover"
                >
                  <span>See the media network</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Container>
        </Section>

        {/* 3. SERVICES (TECHNOLOGY) — Clean cards without nested boxes */}
        <Section id="services" surface="paper" bordered>
          <Container>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="max-w-xl">
                <Eyebrow>Technology services</Eyebrow>
                <Heading as="h2" size="section" className="mt-3">
                  Practical engineering, clear deliverables.
                </Heading>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:text-brand-hover"
              >
                <span>Full service details</span>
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
                    <p className="text-xs font-medium text-brand">
                      {service.engagement}
                    </p>
                    <Heading as="h3" size="card" className="mt-2">
                      {service.title}
                    </Heading>
                    <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
                      {service.summary}
                    </p>
                  </div>

                  <p className="mt-6 pt-4 border-t border-border text-xs sm:text-sm text-ink-muted">
                    <span className="font-semibold text-ink">Deliverable: </span>
                    {service.deliverables}
                  </p>
                </Card>
              ))}
            </div>
          </Container>
        </Section>

        {/* 4. HOW WE WORK — Open horizontal timeline */}
        <Section surface="alt" bordered>
          <Container>
            <div className="max-w-xl">
              <Eyebrow>How we work</Eyebrow>
              <Heading as="h2" size="section" className="mt-3">
                Four steps, without agency overhead.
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

        {/* 5. SECURITY — Non-repetitive split */}
        <Section id="security" surface="tint" bordered>
          <Container>
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <Eyebrow>Security checks</Eyebrow>
                <Heading as="h2" size="section" className="mt-3">
                  Calm, thorough reviews before things break.
                </Heading>
                <p className="mt-4 max-w-[52ch] text-ink-muted leading-relaxed">
                  We inspect the parts of your application and infrastructure
                  where real vulnerabilities hide, then hand your engineers clear
                  reproduction notes and fixes—with a re-check once merged.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Button href="/contact?service=security" variant="primary" size="md">
                    Book a security check
                  </Button>
                  <Button href="/services#security" variant="outline" size="md">
                    See full scope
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
                  We turn long-form streams, podcasts, and brand footage into
                  platform-native short clips and distribute them across regional
                  channels—especially across South Asian and Asian audiences.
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

        {/* 7. WORK / PROJECTS (COMPACT PLACEHOLDERS) */}
        <Section id="work" surface="alt" bordered>
          <Container>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <Eyebrow>Selected work</Eyebrow>
                <Heading as="h2" size="section" className="mt-3">
                  Client projects &amp; case studies
                </Heading>
              </div>
              <Badge variant="placeholder">TODO: Add verified case studies</Badge>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {projectPlaceholders.map((project) => (
                <Card
                  key={project.id}
                  surface="white"
                  padding="md"
                  className="border-dashed border-placeholder-border/80"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-ink-subtle">
                      {project.category}
                    </span>
                    <Badge variant="placeholder">TODO</Badge>
                  </div>
                  <Heading as="h3" size="card" className="mt-3">
                    {project.title}
                  </Heading>

                  <dl className="mt-4 space-y-2 text-sm text-ink-muted">
                    <div>
                      <dt className="inline font-semibold text-ink">Problem: </dt>
                      <dd className="inline">{project.problem}</dd>
                    </div>
                    <div>
                      <dt className="inline font-semibold text-ink">Built: </dt>
                      <dd className="inline">{project.built}</dd>
                    </div>
                    <div>
                      <dt className="inline font-semibold text-ink">Outcome: </dt>
                      <dd className="inline">{project.outcome}</dd>
                    </div>
                  </dl>
                </Card>
              ))}
            </div>
          </Container>
        </Section>

        {/* 8. WHY UMAV — Open editorial list */}
        <Section surface="paper" bordered>
          <Container>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <Eyebrow>Why UMAV</Eyebrow>
                <Heading as="h2" size="section" className="mt-3">
                  Built like a small studio, not a bloated agency.
                </Heading>
              </div>

              <div className="lg:col-span-8 divide-y divide-border border-t border-b border-border">
                {whyUmavReasons.map((reason, index) => (
                  <div
                    key={reason.title}
                    className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:gap-6"
                  >
                    <span className="font-heading text-xs font-semibold text-brand shrink-0">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="font-heading text-base font-semibold text-ink">
                        {reason.title}
                      </h3>
                      <p className="mt-1 text-sm text-ink-muted leading-relaxed max-w-[60ch]">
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
            <div className="rounded-xl border border-tint-strong bg-tint p-8 sm:p-12 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <Eyebrow>Start a conversation</Eyebrow>
                <Heading as="h2" size="section" className="mt-3">
                  Tell us what you&apos;re building or reviewing.
                </Heading>
                <p className="mt-3 text-ink-muted leading-relaxed">
                  Send a short note and a senior team member will reply within
                  one business day.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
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
          </Container>
        </Section>
      </main>

      <Footer />
    </>
  );
}
