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
import { mediaStats, mediaWorkflowSteps } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "Media network",
  description:
    "Short-form video clipping and multi-channel content distribution for creators, podcasts, and brands across regional and global feeds.",
  alternates: { canonical: "/media" },
};

const mediaVerticals = [
  {
    id: "creators",
    eyebrow: "For creators & streamers",
    title: "You create the long-form. We handle the clipping and reach.",
    description:
      "Podcasts, livestreams, interviews, and YouTube episodes should not disappear after one upload. We package reactions, takeaways, and stories into short clips and push them across aligned community channels.",
    bullets: [
      "Funny highlights & live reactions",
      "Strong opinions & teaching moments",
      "Consistent daily feed presence across platforms",
    ],
  },
  {
    id: "brands",
    eyebrow: "For brands & campaigns",
    title: "Turn product stories and sponsorships into ongoing feeds.",
    description:
      "One-off integrations fade quickly. We take brand activations, founder interviews, events, and product demos and distribute native short-form clips across relevant channels.",
    bullets: [
      "Campaign & launch clip loops",
      "Founder & event highlights",
      "Targeted regional channel distribution",
    ],
  },
  {
    id: "podcast",
    eyebrow: "For podcasters & hosts",
    title: "One two-hour conversation, dozens of native clips.",
    description:
      "A single episode holds dozens of standalone stories. We curate the strongest segments, refine kinetic captions and pacing, and schedule them across TikTok, Reels, Shorts, and LinkedIn.",
    bullets: [
      "Topic-focused clip curation",
      "Clean captions and audio hook polish",
      "Cross-platform scheduling & testing",
    ],
  },
];

export default function MediaPage() {
  return (
    <>
      <Navbar />

      <main id="main-content" className="flex-1">
        {/* Hero */}
        <Section surface="paper" className="pt-14 pb-16 md:pt-20 md:pb-24">
          <Container>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <Eyebrow>Media arm</Eyebrow>
                <Heading as="h1" size="display" className="mt-4">
                  Short-form clipping and distribution built for sustained reach.
                </Heading>
                <p className="mt-5 max-w-[65ch] text-base sm:text-lg text-ink-muted leading-relaxed">
                  Alongside software engineering, UMAV Media runs a content
                  distribution network. We turn long-form videos, podcasts, and
                  streams into short-form clips and publish them across your
                  accounts and regional partner channels.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Button
                    href="/contact?service=media"
                    variant="primary"
                    size="lg"
                    icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                  >
                    Discuss a media campaign
                  </Button>
                  <Button href="/services" variant="outline" size="lg">
                    See our technology arm
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-1 gap-6 border-t border-border pt-6 sm:grid-cols-3 lg:grid-cols-1 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                {mediaStats.map((stat) => (
                  <div key={stat.label}>
                    <p className="font-heading text-3xl font-semibold tracking-tight text-ink">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-sm font-medium text-ink">
                      {stat.label}
                    </p>
                    <p className="text-xs text-ink-subtle">{stat.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </Section>

        {/* Workflow — open horizontal steps */}
        <Section surface="alt" bordered>
          <Container>
            <div className="max-w-2xl">
              <Eyebrow>How distribution works</Eyebrow>
              <Heading as="h2" size="section" className="mt-3">
                From raw footage to distributed clips.
              </Heading>
              <p className="mt-3 max-w-[65ch] text-ink-muted">
                Most editors hand you files and leave publishing to you. We handle
                selection, editing, and multi-channel distribution together.
              </p>
            </div>

            <ol className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {mediaWorkflowSteps.map((step) => (
                <li
                  key={step.num}
                  className="border-t-2 border-brand/30 pt-5"
                >
                  <span className="font-heading text-xs font-semibold text-brand">
                    {step.num}
                  </span>
                  <h3 className="mt-2 font-heading text-base font-semibold text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                    {step.desc}
                  </p>
                </li>
              ))}
            </ol>
          </Container>
        </Section>

        {/* Verticals — clean cards without nested boxes */}
        <Section surface="paper" bordered>
          <Container>
            <div className="space-y-8">
              {mediaVerticals.map((item) => (
                <Card key={item.id} surface="white" padding="lg">
                  <div
                    id={item.id}
                    className="grid grid-cols-1 gap-8 lg:grid-cols-12 scroll-mt-24"
                  >
                    <div className="lg:col-span-7">
                      <Badge variant="brand">{item.eyebrow}</Badge>
                      <Heading as="h2" size="section" className="mt-4">
                        {item.title}
                      </Heading>
                      <p className="mt-3 max-w-[65ch] text-ink-muted leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    <div className="lg:col-span-5 border-t border-border pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                      <h3 className="font-heading text-sm font-semibold text-ink">
                        What we package
                      </h3>
                      <ul className="mt-3 space-y-2.5 text-sm text-ink-muted">
                        {item.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2">
                            <Check
                              className="mt-0.5 h-4 w-4 text-brand shrink-0"
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </Container>
        </Section>

        {/* Regional Reach + Comparison */}
        <Section surface="tint" bordered>
          <Container>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <Eyebrow>Regional reach</Eyebrow>
                <Heading as="h2" size="section" className="mt-3">
                  Localized feeds for South Asian &amp; Asian audiences.
                </Heading>
                <p className="mt-4 text-ink-muted leading-relaxed">
                  Online audiences are fragmented by language, culture, and
                  posting habits. We adapt captions, framing, and channel timing
                  specifically for regional hubs instead of running a single
                  generic feed.
                </p>
              </div>

              <div className="lg:col-span-7 rounded-xl border border-tint-strong bg-surface p-6 sm:p-8">
                <h3 className="font-heading text-base font-semibold text-ink">
                  Editing agency vs. UMAV distribution
                </h3>
                <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold text-ink-subtle">
                      Typical editing shop
                    </p>
                    <ul className="mt-3 space-y-2 text-sm text-ink-muted">
                      <li>One editor style and fixed pacing</li>
                      <li>Sends clips back for you to upload</li>
                      <li>Relies on a single brand or creator account</li>
                    </ul>
                  </div>
                  <div className="sm:border-l sm:border-border sm:pl-6">
                    <p className="text-xs font-semibold text-brand">
                      UMAV Media network
                    </p>
                    <ul className="mt-3 space-y-2 text-sm text-ink">
                      <li>Multiple formats and hook variations tested</li>
                      <li>Published across aligned network channels</li>
                      <li>Designed for sustained, repeatable reach</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </Section>
      </main>

      <Footer />
    </>
  );
}
