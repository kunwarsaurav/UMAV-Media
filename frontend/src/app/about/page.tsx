import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Card } from "@/components/ui/Card";
import { PlaceholderNote } from "@/components/ui/PlaceholderNote";
import { whyUmavReasons } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about UMAV Media—a small, hands-on technology and media team focused on practical software, security checks, and real audience reach.",
  alternates: { canonical: "/about" },
};

const teamPlaceholders = [
  {
    role: "[TODO: Founder / Principal Engineer]",
    note: "Add name, background, and core focus (architecture, delivery, or security).",
  },
  {
    role: "[TODO: Engineering / Security Lead]",
    note: "Add name, areas of expertise, and notable technical work.",
  },
  {
    role: "[TODO: Media & Distribution Lead]",
    note: "Add name, regional network experience, and campaign operations focus.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main id="main-content" className="flex-1">
        <Section surface="paper" className="pt-12 pb-16 md:pt-18 md:pb-20">
          <Container>
            <div className="max-w-3xl">
              <Eyebrow>About UMAV Media</Eyebrow>
              <Heading as="h1" size="display" className="mt-4">
                A small studio built around shipping software and growing audiences.
              </Heading>
              <p className="mt-5 max-w-[65ch] text-base sm:text-lg text-ink-muted leading-relaxed">
                Most software teams do not think about distribution, and most media
                teams cannot build or secure software. UMAV Media grew out of
                doing both in-house—helping clients engineer dependable products
                while running a short-form content network that reaches real people.
              </p>
            </div>
          </Container>
        </Section>

        <Section surface="alt" bordered>
          <Container>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <Eyebrow>Our story</Eyebrow>
                <Heading as="h2" size="section" className="mt-3">
                  Practical engineering first, backed by distribution proof.
                </Heading>
              </div>
              <div className="lg:col-span-7 space-y-4 text-ink-muted leading-relaxed max-w-[65ch]">
                <p>
                  Our primary work is software consulting, dedicated engineering
                  teams, end-to-end project delivery, and security checks. Clients
                  bring us in when they want clear technical judgment, reliable
                  execution, and honest communication.
                </p>
                <p>
                  Alongside client engineering, we operate our media arm: turning
                  long-form videos, streams, and podcasts into short-form clips
                  and distributing them across a wide channel network. That work
                  keeps us grounded in how audiences actually behave online.
                </p>
                <PlaceholderNote
                  label="TODO: Add founding year, city/timezone, and company story specifics"
                  description="Replace this block with exact founding details, primary working hours/timezone, and any specific milestones you want highlighted."
                />
              </div>
            </div>
          </Container>
        </Section>

        <Section surface="paper" bordered>
          <Container>
            <div className="max-w-2xl">
              <Eyebrow>How we operate</Eyebrow>
              <Heading as="h2" size="section" className="mt-3">
                Principles we try not to compromise on
              </Heading>
            </div>
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {whyUmavReasons.map((reason) => (
                <Card key={reason.title} surface="white" padding="md">
                  <Heading as="h3" size="card">
                    {reason.title}
                  </Heading>
                  <p className="mt-2.5 text-sm text-ink-muted leading-relaxed">
                    {reason.description}
                  </p>
                </Card>
              ))}
            </div>
          </Container>
        </Section>

        <Section surface="alt" bordered>
          <Container>
            <div className="max-w-2xl">
              <Eyebrow>Team</Eyebrow>
              <Heading as="h2" size="section" className="mt-3">
                The people behind the work
              </Heading>
              <p className="mt-3 text-sm text-ink-muted">
                Placeholder roster below—replace with real team names, roles, and
                short bios before publishing.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {teamPlaceholders.map((member) => (
                <PlaceholderNote
                  key={member.role}
                  label={member.role}
                  description={member.note}
                />
              ))}
            </div>

            <div className="mt-12 flex flex-wrap gap-3">
              <Button
                href="/contact"
                variant="primary"
                size="lg"
                icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                Talk to our team
              </Button>
              <Button href="/services" variant="outline" size="lg">
                View our services
              </Button>
            </div>
          </Container>
        </Section>
      </main>

      <Footer />
    </>
  );
}
