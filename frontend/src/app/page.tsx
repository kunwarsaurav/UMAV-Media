import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/Button";
import { Container } from "@/components/ui/Container";

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const atAGlance = [
  {
    term: "What we do",
    detail:
      "Security reviews, fixes and development for software startups. Short-form clipping and distribution for creators.",
  },
  {
    term: "Who it's for",
    detail:
      "Founders shipping apps on Lovable, Bolt, Supabase or Next.js, and streamers, podcasters and YouTubers.",
  },
  {
    term: "How we work",
    detail:
      "One project lead, a fixed scope agreed up front, and vetted specialists matched to each job.",
  },
  {
    term: "Where we are",
    detail: "Kathmandu, Nepal. We work with clients abroad by email and video call.",
  },
];

type Service = {
  id: string;
  number: string;
  title: string;
  summary: string;
  includes: string[];
  outcome: string;
  cta: { label: string; href: string };
};

const startupServices: Service[] = [
  {
    id: "security-review",
    number: "01",
    title: "Security review",
    summary:
      "Apps built quickly, especially with AI tools, often go live with open database rules, keys in the browser or pages any logged-in user can reach. We look for these problems before your users or an attacker find them.",
    includes: [
      "Login, sessions and password reset flows",
      "Database access rules, such as Supabase row-level security",
      "API routes: who can read or change what",
      "Keys, tokens and secrets exposed in code or the browser",
      "Hosting settings, headers and third-party services",
    ],
    outcome:
      "A written report that ranks every issue by risk and explains the fix, plus a call to walk your team through it.",
    cta: { label: "Ask for a security review", href: "/contact?service=security" },
  },
  {
    id: "fixes",
    number: "02",
    title: "Fixes and re-test",
    summary:
      "If you would rather not fix the findings yourselves, we do it in your codebase and then test again to confirm each issue is closed.",
    includes: [
      "Fixes for critical and high-risk issues first",
      "Changes delivered as reviewable pull requests",
      "A re-test of every fixed issue",
    ],
    outcome: "Your code with the issues closed, and an updated report showing what changed.",
    cta: { label: "Ask about fixes", href: "/contact?service=security" },
  },
  {
    id: "development",
    number: "03",
    title: "Development",
    summary:
      "New features, internal tools and full web apps, built by engineers from our network and managed by us, either as a fixed project or a monthly team.",
    includes: [
      "Web apps and dashboards (React, Next.js, Node.js, Supabase, Postgres)",
      "Integrations with payments, CRMs and other APIs",
      "Maintenance and ongoing feature work",
    ],
    outcome: "Working software, the source code in your repository, and handover notes.",
    cta: { label: "Discuss a project", href: "/contact?service=project" },
  },
];

const creatorServices: Service[] = [
  {
    id: "clipping",
    number: "04",
    title: "Clipping and editing",
    summary:
      "We go through your streams, podcasts and long videos, find the moments that hold attention, and edit them into vertical clips made for each platform.",
    includes: [
      "Picking the strongest moments from each stream or episode",
      "Vertical edits with captions, hooks and clean audio",
      "A steady schedule of clips, agreed with you",
    ],
    outcome: "Ready-to-post clips delivered on a regular schedule.",
    cta: { label: "Talk about clipping", href: "/contact?service=media" },
  },
  {
    id: "distribution",
    number: "05",
    title: "Posting and distribution",
    summary:
      "We can also post the clips for you across TikTok, Instagram Reels and YouTube Shorts, and through our network of clipping channels, so new viewers keep finding you.",
    includes: [
      "Posting on your accounts, if you want us to",
      "Distribution through partner clipping channels",
      "Simple reporting on what performed",
    ],
    outcome: "More of your best moments in front of new audiences, without extra work from you.",
    cta: { label: "Ask about distribution", href: "/contact?service=media" },
  },
];

const deliverySteps = [
  {
    title: "Intro call",
    text: "We learn what you've built or what you create, and what you need from us. If we're not the right fit, we say so.",
  },
  {
    title: "Scope and quote",
    text: "You get a written scope: what we'll do, what you'll receive, the timeline and a fixed price. Nothing starts until you agree.",
  },
  {
    title: "Delivery",
    text: "Your project lead assigns specialists from our network, reviews their work and keeps you updated as it moves.",
  },
  {
    title: "Handover",
    text: "You receive the report, code or clips, with time to ask questions. For security work, we re-test after fixes.",
  },
];

const commitments = [
  {
    title: "Permission first",
    text: "We only test systems you own, with your written approval of the scope.",
  },
  {
    title: "Confidentiality",
    text: "We're happy to sign an NDA before we see your code or content.",
  },
  {
    title: "You own the work",
    text: "Code, reports and clips we make for you belong to you.",
  },
  {
    title: "Plain language",
    text: "Reports and updates are written so a non-technical founder can follow them.",
  },
];

const faqs = [
  {
    q: "How much does a security review cost?",
    a: "It depends on the size of your app. After a short call we send a fixed price, so you know the full cost before we start.",
  },
  {
    q: "What do you need from us for a review?",
    a: "Usually read access to your code, a test account, and written approval of what we're allowed to test.",
  },
  {
    q: "Who actually does the work?",
    a: "Specialists from our vetted network, chosen for each job: security engineers, developers or video editors. Your project lead manages them and checks the work before it reaches you.",
  },
  {
    q: "How do clipping projects usually run?",
    a: "Usually month to month. We agree how many clips you want and where they go, then deliver on that schedule.",
  },
];

/* ------------------------------------------------------------------ */
/* Building blocks                                                     */
/* ------------------------------------------------------------------ */

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
      {children}
    </p>
  );
}

function ServiceRow({ service }: { service: Service }) {
  return (
    <article
      id={service.id}
      className="scroll-mt-20 grid grid-cols-1 gap-6 border-t border-border py-10 md:grid-cols-12 md:gap-10"
    >
      <div className="md:col-span-4">
        <p className="text-sm tabular-nums text-ink-subtle">{service.number}</p>
        <h3 className="mt-2 font-heading text-2xl font-medium text-ink">
          {service.title}
        </h3>
      </div>
      <div className="md:col-span-8">
        <p className="text-ink-muted leading-relaxed">{service.summary}</p>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <p className="text-sm font-semibold text-ink">What&apos;s covered</p>
            <ul className="mt-2 space-y-1.5 text-sm text-ink-muted">
              {service.includes.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span aria-hidden="true" className="mt-[0.6rem] h-px w-3 shrink-0 bg-ink-subtle" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold text-ink">What you get</p>
            <p className="mt-2 text-sm text-ink-muted leading-relaxed">
              {service.outcome}
            </p>
            <Link
              href={service.cta.href}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-brand underline-offset-4 hover:underline"
            >
              {service.cta.label}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main id="main-content" className="flex-1">
        {/* 1. Intro: what we do, for whom, next step */}
        <section className="border-b border-border">
          <Container className="pt-14 pb-14 md:pt-24 md:pb-20">
            <p className="text-sm text-ink-muted">UMAV Media · Kathmandu, Nepal</p>
            <h1 className="mt-5 max-w-4xl font-heading text-[2.1rem] font-medium leading-[1.12] tracking-[-0.01em] text-ink sm:text-5xl lg:text-[3.6rem]">
              Security reviews and development for startups. Short&#8209;form
              clipping for creators.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-muted">
              We check fast-built apps for security problems and fix them, build
              software for growing teams, and turn long streams and podcasts into
              clips for TikTok, Reels and Shorts.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button href="/contact" variant="primary" size="lg">
                Tell us about your project
              </Button>
              <Link
                href="#services"
                className="text-sm font-medium text-ink underline decoration-border-strong underline-offset-4 hover:decoration-ink"
              >
                See what we do
              </Link>
            </div>

            <dl className="mt-14 grid grid-cols-1 border-t border-border sm:grid-cols-2 lg:grid-cols-4">
              {atAGlance.map((row) => (
                <div
                  key={row.term}
                  className="border-b border-border py-5 sm:pr-6 lg:border-b-0"
                >
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-subtle">
                    {row.term}
                  </dt>
                  <dd className="mt-2 text-[0.95rem] leading-relaxed text-ink">
                    {row.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </Container>
        </section>

        {/* 2. Services */}
        <section id="services" className="scroll-mt-16 py-16 md:py-24">
          <Container>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-10">
              <div className="md:col-span-4">
                <SectionLabel>For startups</SectionLabel>
              </div>
              <div className="md:col-span-8">
                <h2 className="font-heading text-3xl font-medium leading-tight text-ink sm:text-4xl">
                  Find the security gaps in your app, close them, and keep
                  building.
                </h2>
              </div>
            </div>
            <div className="mt-10">
              {startupServices.map((s) => (
                <ServiceRow key={s.id} service={s} />
              ))}
            </div>

            <div className="mt-16 grid grid-cols-1 gap-6 md:mt-24 md:grid-cols-12 md:gap-10">
              <div className="md:col-span-4">
                <SectionLabel>For creators</SectionLabel>
              </div>
              <div className="md:col-span-8">
                <h2 className="font-heading text-3xl font-medium leading-tight text-ink sm:text-4xl">
                  Turn every stream and episode into clips that reach new
                  viewers.
                </h2>
              </div>
            </div>
            <div className="mt-10 border-b border-border">
              {creatorServices.map((s) => (
                <ServiceRow key={s.id} service={s} />
              ))}
            </div>
          </Container>
        </section>

        {/* 3. How delivery works */}
        <section className="bg-surface-alt py-16 md:py-24">
          <Container>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-10">
              <div className="md:col-span-4">
                <SectionLabel>How we work</SectionLabel>
              </div>
              <div className="md:col-span-8">
                <h2 className="font-heading text-3xl font-medium leading-tight text-ink sm:text-4xl">
                  One lead for your project, the right specialists behind it.
                </h2>
                <p className="mt-5 max-w-2xl text-ink-muted leading-relaxed">
                  UMAV runs a network of vetted security engineers, developers
                  and video editors. For each project we choose the people with
                  the right skills, manage them, and check their work before it
                  reaches you. You deal with one person from start to finish.
                </p>
              </div>
            </div>

            <ol className="mt-12 grid grid-cols-1 border-t border-border-strong sm:grid-cols-2 lg:grid-cols-4">
              {deliverySteps.map((step, i) => (
                <li
                  key={step.title}
                  className="border-b border-border py-7 sm:pr-8 lg:border-b-0"
                >
                  <p className="text-sm tabular-nums text-ink-subtle">
                    Step {i + 1}
                  </p>
                  <h3 className="mt-2 font-heading text-xl font-medium text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                    {step.text}
                  </p>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        {/* 4. Commitments */}
        <section className="py-16 md:py-24">
          <Container>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-10">
              <div className="md:col-span-4">
                <SectionLabel>What you can expect</SectionLabel>
              </div>
              <dl className="md:col-span-8 grid grid-cols-1 gap-x-10 sm:grid-cols-2">
                {commitments.map((c) => (
                  <div key={c.title} className="border-t border-border py-6">
                    <dt className="font-heading text-lg font-medium text-ink">
                      {c.title}
                    </dt>
                    <dd className="mt-1.5 text-sm text-ink-muted leading-relaxed">
                      {c.text}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Container>
        </section>

        {/* 5. Questions */}
        <section className="border-t border-border py-16 md:py-24">
          <Container>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-10">
              <div className="md:col-span-4">
                <SectionLabel>Common questions</SectionLabel>
              </div>
              <div className="md:col-span-8 divide-y divide-border border-y border-border">
                {faqs.map((f) => (
                  <div key={f.q} className="py-6">
                    <h3 className="font-heading text-lg font-medium text-ink">
                      {f.q}
                    </h3>
                    <p className="mt-2 text-ink-muted leading-relaxed">{f.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </section>

        {/* 6. Contact */}
        <section className="bg-night py-16 text-white md:py-24">
          <Container className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-end md:gap-10">
            <div className="md:col-span-8">
              <h2 className="font-heading text-3xl font-medium leading-tight text-white sm:text-4xl">
                Tell us what you&apos;re building or creating.
              </h2>
              <p className="mt-4 max-w-xl text-white/70 leading-relaxed">
                Send a short note about your app or channel. We usually reply
                within one business day.
              </p>
            </div>
            <div className="md:col-span-4 flex flex-col items-start gap-4 md:items-end">
              <Link
                href="/contact"
                className="inline-flex h-12 items-center gap-2 rounded-md bg-white px-6 text-[0.9375rem] font-medium text-ink transition-colors hover:bg-white/90"
              >
                Contact us
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="mailto:info@umavmedia.com"
                className="inline-flex items-center gap-1.5 text-sm text-white/80 underline-offset-4 hover:text-white hover:underline"
              >
                info@umavmedia.com
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </Container>
        </section>
      </main>

      <Footer />
    </>
  );
}
