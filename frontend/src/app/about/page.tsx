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
import { whyUmavReasons } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about UMAV Media—a small, hands-on technology and media team focused on practical software, security checks, and real audience reach.",
  alternates: { canonical: "/about" },
};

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
                A small studio built around shipping secure websites and growing audiences.
              </Heading>
              <p className="mt-5 max-w-[65ch] text-base sm:text-lg text-ink-muted leading-relaxed">
                Most web agencies ignore security, and most security shops never
                build for real customers or distribution. Based in Kathmandu,
                Nepal, UMAV Media designs and hardens every kind of website and
                web app while running an active short-form media network.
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
                  UMAV Media started in short-form content distribution—building
                  a network that has generated 60M+ views for creators and
                  brands. Today our primary focus is engineering and security:
                  building websites and web apps, embedding developers, and
                  running 3–5 day security reviews with pull-request fixes.
                </p>
                <p>
                  Based in Kathmandu, Nepal, we work with clients globally over
                  video calls and shared repositories—and keeping our media arm
                  active keeps our team sharp on how real products win users.
                </p>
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

            <div className="mt-12 flex flex-wrap gap-3">
              <Button
                href="/contact"
                variant="primary"
                size="lg"
                icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                Talk to us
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
