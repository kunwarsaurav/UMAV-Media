import type { FaqItem } from "@/components/FaqAccordion";

export interface ServiceItem {
  id: string;
  title: string;
  summary: string;
  deliverables: string;
  engagement: string;
  details: string[];
}

export const technologyServices: ServiceItem[] = [
  {
    id: "consulting",
    title: "Site design & software consulting",
    summary:
      "Clear architecture, UX structure, and technical planning for any type of website or web app before your team commits months of build time.",
    deliverables:
      "Site architecture, UX/page blueprint, codebase review, and direct sessions with your founders or product leads.",
    engagement: "1–2 week blueprint or audit",
    details: [
      "Marketing sites, SaaS products, marketplaces, and customer portals",
      "Codebase, SEO, performance, and database bottleneck reviews",
      "Build-vs-buy decisions and third-party integration planning",
    ],
  },
  {
    id: "outsourcing",
    title: "Dedicated engineering teams",
    summary:
      "Vetted engineers embedded into your Slack, Linear, and GitHub workflow to design, build, and harden web apps and internal tools.",
    deliverables:
      "Weekly shipped PRs, clean documentation, shared issue tracking, and one project lead managing delivery.",
    engagement: "Monthly team or fractional squad",
    details: [
      "Full-stack web apps (Next.js, React, Node.js, Supabase, Postgres)",
      "Internal admin dashboards, billing workflows, and custom portals",
      "Ongoing feature velocity, test coverage, and hardening",
    ],
  },
  {
    id: "projects",
    title: "Market-ready website delivery",
    summary:
      "We design, build, secure, and launch every kind of client website—company sites, SaaS platforms, storefronts, and portals—with fixed scope agreed up front.",
    deliverables:
      "Responsive production site in your repository, SEO/metadata setup, security headers, and clean handover notes.",
    engagement: "Fixed-scope build (typically 3–10 weeks)",
    details: [
      "Company & product sites, custom storefronts, SaaS apps, and portals",
      "Performance, accessibility, SEO sitemap/robots, and payment/CRM APIs",
      "Clear weekly demos so your launch hits the market cleanly",
    ],
  },
  {
    id: "security",
    title: "Security hardening & reviews",
    summary:
      "Protect your site and fast-built apps (Next.js, Supabase, Lovable, Bolt) from prying eyes and attackers—with concrete fixes and re-testing.",
    deliverables:
      "Risk-ranked report in plain language, HTTP header/CSP hardening, optional fix PRs, and verification re-testing.",
    engagement: "Pre-launch check or hardening sprint",
    details: [
      "Login, session handling, password reset, and permission boundaries",
      "Database access rules (Supabase RLS), API routes, and CSP/security headers",
      "Exposed keys, dependency CVEs, hosting configs, and third-party leaks",
    ],
  },
];

export const processSteps = [
  {
    step: "01",
    title: "Intro & discovery",
    description:
      "We learn what you have built or create, inspect existing code or goals, and confirm if we are the right fit.",
  },
  {
    step: "02",
    title: "Fixed scope & quote",
    description:
      "You get a written scope with deliverables, timeline, and a clear fixed or monthly price before any work starts.",
  },
  {
    step: "03",
    title: "Build or audit",
    description:
      "One project lead coordinates vetted engineers, security specialists, or editors and reviews everything before you see it.",
  },
  {
    step: "04",
    title: "Handover & re-test",
    description:
      "You receive the code, report, or clips with full ownership—and for security work, we re-test once fixes land.",
  },
];

export const siteTypesBuilt = [
  {
    type: "Company & product sites",
    detail: "Fast, accessible marketing sites built to convert and rank cleanly.",
  },
  {
    type: "SaaS & web applications",
    detail: "Authenticated dashboards, billing flows, and multi-tenant APIs.",
  },
  {
    type: "Storefronts & marketplaces",
    detail: "Checkout-ready commerce and booking flows with locked-down payments.",
  },
  {
    type: "Client portals & internal tools",
    detail: "Role-gated admin panels, CRMs, and automated operational workflows.",
  },
];

export const mediaStats = [
  {
    value: "60M+",
    label: "Total campaign views",
    note: "Across our short-form distribution network",
  },
  {
    value: "1,000+",
    label: "Distribution network members",
    note: "Active channels and regional pages",
  },
  {
    value: "4",
    label: "Major platforms synced",
    note: "TikTok, Instagram Reels, YouTube Shorts, and X / LinkedIn",
  },
];

export const whyUmavReasons = [
  {
    title: "One lead, vetted specialists",
    description:
      "You talk directly to one project lead who assigns and reviews work from vetted engineers, security reviewers, or video editors.",
  },
  {
    title: "Permission first & NDA-ready",
    description:
      "We only test systems you own with written scope approval, and we are happy to sign an NDA before seeing code or footage.",
  },
  {
    title: "You own every deliverable",
    description:
      "All source code, security reports, and edited clips belong to you in your own repositories and accounts.",
  },
  {
    title: "Engineering plus audience reach",
    description:
      "Running an active short-form media network keeps our team sharp on how real products get discovered and adopted.",
  },
  {
    title: "Plain language, clear scope",
    description:
      "Reports, quotes, and weekly updates are written so a non-technical founder can follow every decision without guesswork.",
  },
];

export const homeFaqs: FaqItem[] = [
  {
    question: "How much does a security review cost, and what do you need?",
    answer:
      "It depends on the size of your app. After a short intro call we send a fixed price before anything starts—we usually just need read access to your code, a test account, and written approval of the scope.",
  },
  {
    question: "Who actually does the engineering, security, and clipping work?",
    answer:
      "Specialists from our vetted network chosen for each job: security engineers, full-stack developers, or video editors. One project lead manages the work and reviews everything before it reaches you.",
  },
  {
    question: "How do dedicated teams and project delivery work?",
    answer:
      "Our engineers join your Slack, Linear or Jira, and GitHub to ship pull requests weekly—or take on a fixed-scope web app or internal tool end to end from Kathmandu, Nepal with regular video check-ins.",
  },
  {
    question: "How does short-form clipping and distribution usually run?",
    answer:
      "Usually month to month. You send streams, podcasts, or long-form video; we agree on clip volume and platforms, edit vertical clips, and publish across your accounts or our regional distribution channels.",
  },
];

export const mediaWorkflowSteps = [
  {
    num: "01",
    title: "Share your long-form content",
    desc: "Send us podcast episodes, streams, interviews, YouTube videos, or raw event footage.",
  },
  {
    num: "02",
    title: "Identify high-retention moments",
    desc: "We pull out stories, clear explanations, debates, and product moments that hold attention.",
  },
  {
    num: "03",
    title: "Edit for native feeds",
    desc: "Editors format pacing, framing, captions, and audio hooks for TikTok, Reels, Shorts, and LinkedIn.",
  },
  {
    num: "04",
    title: "Distribute across the network",
    desc: "Clips publish across aligned network channels with regional targeting so reach does not depend on one profile.",
  },
];
