import Link from "next/link";
import { ArrowRight, Check, Clapperboard, ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { mediaStats } from "@/data/siteContent";

const startupServices = [
  {
    title: "Security review",
    text: "We test your login, database rules, APIs and stored keys, then send a written report of every issue, ranked by risk, with the fix for each.",
  },
  {
    title: "Fixes",
    text: "Want the issues closed for you? We fix them in your code and check again afterwards.",
  },
  {
    title: "Development",
    text: "New features, internal tools and full web apps, built by engineers from our network and managed by us.",
  },
];

const creatorSteps = [
  "Send us your streams, podcasts or long videos.",
  "We pick the moments people will watch to the end.",
  "We edit vertical clips with captions and strong hooks.",
  "Clips go out on TikTok, Instagram Reels and YouTube Shorts.",
];

const workSteps = [
  {
    title: "Tell us what you need",
    text: "A short message or a call. No long forms.",
  },
  {
    title: "Get a clear scope and price",
    text: "You see exactly what we'll do and what it costs before any work starts.",
  },
  {
    title: "We deliver, you get one contact",
    text: "Vetted specialists from our network do the work. We manage it, check it and keep you updated.",
  },
];

const reasons = [
  "One point of contact from start to finish",
  "Scope and price agreed before work starts",
  "Written reports you can share with your team or investors",
  "Happy to sign an NDA before we see your code",
];

const pathLinkClass =
  "group flex items-center gap-4 rounded-xl border border-white/15 bg-white/5 p-5 transition-colors hover:bg-white/10";

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main id="main-content" className="flex-1">
        {/* 1. HERO: what we do and for whom, in one glance */}
        <section className="relative overflow-hidden bg-night text-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-brand/40 blur-3xl"
          />
          <Container className="relative pt-14 pb-16 md:pt-24 md:pb-24">
            <p className="text-sm font-semibold text-gold">
              UMAV Media · Kathmandu, Nepal
            </p>
            <h1 className="mt-4 max-w-4xl font-heading text-[2rem] leading-[1.15] font-semibold text-white sm:text-5xl lg:text-6xl">
              We secure and build apps for startups, and turn creators&apos;
              streams into short clips.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
              UMAV Media is an outsourcing team. We find and fix security holes
              in apps built fast with tools like Lovable, Bolt and Supabase, and
              we cut long streams and podcasts into daily clips for TikTok, Reels
              and Shorts.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                href="/contact"
                variant="gold"
                size="lg"
                icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                Tell us what you need
              </Button>
            </div>

            {/* Two clear paths */}
            <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 md:mt-16">
              <Link href="#startups" className={pathLinkClass}>
                <ShieldCheck className="h-7 w-7 shrink-0 text-gold" aria-hidden="true" />
                <span className="flex-1">
                  <span className="block font-heading font-semibold text-white">
                    I run a startup
                  </span>
                  <span className="block text-sm text-white/70">
                    Security review, fixes and development
                  </span>
                </span>
                <ArrowRight
                  className="h-5 w-5 text-white/60 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link href="#creators" className={pathLinkClass}>
                <Clapperboard className="h-7 w-7 shrink-0 text-gold" aria-hidden="true" />
                <span className="flex-1">
                  <span className="block font-heading font-semibold text-white">
                    I&apos;m a creator or streamer
                  </span>
                  <span className="block text-sm text-white/70">
                    Short-form clipping and distribution
                  </span>
                </span>
                <ArrowRight
                  className="h-5 w-5 text-white/60 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Container>
        </section>

        {/* 2. FOR STARTUPS */}
        <section id="startups" className="scroll-mt-16 bg-paper py-16 md:py-24">
          <Container>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-5">
                <Eyebrow>For startups</Eyebrow>
                <Heading as="h2" size="section" className="mt-3">
                  Built your app fast? Make sure it&apos;s safe before it grows.
                </Heading>
                <p className="mt-4 text-ink-muted leading-relaxed">
                  Apps built quickly with AI tools often ship with open database
                  rules, exposed keys or pages anyone can reach. We find those
                  problems before your users or attackers do.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Button
                    href="/contact?service=security"
                    variant="primary"
                    size="md"
                    icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                  >
                    Ask for a security review
                  </Button>
                  <Button href="/services" variant="outline" size="md">
                    All tech services
                  </Button>
                </div>
              </div>

              <ol className="lg:col-span-7 divide-y divide-border border-y border-border">
                {startupServices.map((item, i) => (
                  <li key={item.title} className="flex gap-5 py-6">
                    <span className="font-heading text-sm font-semibold text-brand">
                      0{i + 1}
                    </span>
                    <div>
                      <h3 className="font-heading text-lg font-semibold text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-ink-muted leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Container>
        </section>

        {/* 3. FOR CREATORS */}
        <section id="creators" className="scroll-mt-16 bg-tint py-16 md:py-24">
          <Container>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-5">
                <Eyebrow>For creators and streamers</Eyebrow>
                <Heading as="h2" size="section" className="mt-3">
                  Your long streams, cut into clips that get watched.
                </Heading>
                <p className="mt-4 text-ink-muted leading-relaxed">
                  You keep creating. We turn every stream or episode into a
                  steady feed of short clips, so new viewers find you every day.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Button
                    href="/contact?service=media"
                    variant="primary"
                    size="md"
                    icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                  >
                    Talk about clipping
                  </Button>
                  <Button href="/media" variant="outline" size="md">
                    How clipping works
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-7">
                <ul className="space-y-4">
                  {creatorSteps.map((step) => (
                    <li key={step} className="flex items-start gap-3">
                      <Check className="mt-1 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
                      <span className="text-ink leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ul>

                <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-tint-strong pt-6">
                  {mediaStats.map((stat) => (
                    <div key={stat.label} className="flex flex-col">
                      <dt className="text-xs text-ink-muted sm:text-sm">
                        {stat.label}
                      </dt>
                      <dd className="order-first font-heading text-2xl font-semibold text-ink sm:text-3xl">
                        {stat.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </Container>
        </section>

        {/* 4. HOW IT WORKS + TRUST */}
        <section className="bg-paper py-16 md:py-24">
          <Container>
            <Eyebrow>How it works</Eyebrow>
            <Heading as="h2" size="section" className="mt-3 max-w-2xl">
              Three simple steps, whatever you need.
            </Heading>
            <ol className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
              {workSteps.map((step, i) => (
                <li key={step.title}>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-night font-heading text-sm font-semibold text-gold">
                    {i + 1}
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-semibold text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-ink-muted leading-relaxed">
                    {step.text}
                  </p>
                </li>
              ))}
            </ol>

            <ul className="mt-14 grid grid-cols-1 gap-x-8 gap-y-3 border-t border-border pt-8 sm:grid-cols-2">
              {reasons.map((reason) => (
                <li key={reason} className="flex items-start gap-3">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
                  <span className="text-ink-muted">{reason}</span>
                </li>
              ))}
            </ul>

            <p className="mt-8 text-sm text-ink-muted">
              Need something else? We also help with design, marketing and
              back-office support.{" "}
              <Link href="/contact" className="font-medium text-brand hover:underline">
                Ask us
              </Link>
              .
            </p>
          </Container>
        </section>

        {/* 5. CONTACT CTA */}
        <section className="bg-night py-16 text-white md:py-20">
          <Container className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <h2 className="font-heading text-2xl font-semibold text-white sm:text-3xl">
                Tell us what you&apos;re working on.
              </h2>
              <p className="mt-3 text-white/75">
                Send a short note. We usually reply within one business day.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button
                href="/contact"
                variant="gold"
                size="lg"
                icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                Contact us
              </Button>
              <Button href="mailto:info@umavmedia.com" variant="onDark" size="lg">
                info@umavmedia.com
              </Button>
            </div>
          </Container>
        </section>
      </main>

      <Footer />
    </>
  );
}
