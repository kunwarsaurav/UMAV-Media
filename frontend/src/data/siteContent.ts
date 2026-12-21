import type { FaqItem } from "@/components/FaqAccordion";

export interface ServiceItem {
  id: string;
  title: string;
  summary: string;
  deliverables: string;
  engagement: string;
  turnaround: string;
  ctaLabel: string;
  serviceParam: "security" | "project" | "outsourcing" | "consulting" | "media";
  details: string[];
}

export const technologyServices: ServiceItem[] = [
  {
    id: "security",
    title: "Security review & fixes",
    summary:
      "For live or pre-launch apps—especially fast-built products on Next.js, Supabase, Lovable, or Bolt—where open database rules or broken auth can expose user data.",
    deliverables:
      "Risk-ranked report in plain English, a walkthrough call, reviewable fix PRs, and a re-test of every patch.",
    engagement: "Fixed-price audit",
    turnaround: "3–5 business days",
    ctaLabel: "Book a security review",
    serviceParam: "security",
    details: [
      "Authentication, session cookies, password resets, and role boundaries",
      "Supabase row-level security (RLS) policies and API route authorization",
      "Exposed browser keys, dependency CVEs, and CSP/security headers",
    ],
  },
  {
    id: "projects",
    title: "Website & web app builds",
    summary:
      "You bring the product or business goal; we design, build, harden, and launch your marketing site, SaaS app, storefront, or client portal end to end.",
    deliverables:
      "Production codebase in your GitHub repo, SEO & sitemap setup, security headers, and handover docs.",
    engagement: "Fixed-scope build",
    turnaround: "3–8 weeks typical",
    ctaLabel: "Scope a build",
    serviceParam: "project",
    details: [
      "Company & product sites, custom storefronts, SaaS apps, and portals",
      "Stripe/payment flows, CRM integrations, and database architecture",
      "Weekly staging demos so nothing surprises you before launch",
    ],
  },
  {
    id: "outsourcing",
    title: "Dedicated engineering team",
    summary:
      "Need steady shipping capacity without months of hiring? Embed vetted full-stack engineers directly into your Slack, Linear, and GitHub.",
    deliverables:
      "Weekly shipped PRs, test coverage, shared issue tracking, and one project lead managing delivery.",
    engagement: "Monthly squad",
    turnaround: "Starts in ~1 week",
    ctaLabel: "Discuss an embedded team",
    serviceParam: "outsourcing",
    details: [
      "Next.js, React, TypeScript, Node.js, Python, Postgres & Supabase",
      "Internal admin dashboards, billing workflows, and automation",
      "Architecture consulting and ongoing maintenance included",
    ],
  },
  {
    id: "consulting",
    title: "Architecture & pre-build blueprint",
    summary:
      "A short technical engagement before you commit engineering budget—reviewing existing bottlenecks, build-vs-buy choices, and system design.",
    deliverables:
      "Written architecture blueprint, risk checklist, and milestone plan your own team or ours can execute.",
    engagement: "1–2 week review",
    turnaround: "5–10 business days",
    ctaLabel: "Book an architecture review",
    serviceParam: "consulting",
    details: [
      "Codebase & database performance bottleneck analysis",
      "Schema design, third-party vendor selection, and cost estimates",
      "Direct working sessions with your founders or engineering lead",
    ],
  },
];

export const processSteps = [
  {
    step: "01",
    title: "15-min intro call",
    description:
      "You walk us through your app, product idea, or channel. If we are not the right fit, we tell you on the call.",
  },
  {
    step: "02",
    title: "Fixed scope & price",
    description:
      "Within 48 hours you get a written scope with exact deliverables, turnaround time, and price—no work starts until you approve.",
  },
  {
    step: "03",
    title: "Build or audit",
    description:
      "One project lead coordinates vetted engineers, security reviewers, or editors and checks every deliverable before it reaches you.",
  },
  {
    step: "04",
    title: "Handover & re-test",
    description:
      "Everything lands in your own repos and accounts—and for security work, we re-test every fix before sign-off.",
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
      "We started in media distribution; running a 60M+-view clipping network keeps our engineering grounded in how products actually win users.",
  },
  {
    title: "Plain language, clear turnaround",
    description:
      "Quotes, security findings, and weekly updates are written so a non-technical founder can follow every step without guesswork.",
  },
];

export const homeFaqs: FaqItem[] = [
  {
    question: "How fast is a security review, and what do you need from us?",
    answer:
      "Most app security reviews wrap up in 3–5 business days. We send a fixed quote after a short call, and only need read access to your repository, a test account, and written approval of the test scope.",
  },
  {
    question: "What happens if you find security issues—do we fix them or do you?",
    answer:
      "Either way works. You always get a prioritized report with exact reproduction steps and fix instructions. If you want us to patch them, we open reviewable pull requests in your repo and re-test every fix.",
  },
  {
    question: "Who actually does the engineering, security, and clipping work?",
    answer:
      "Specialists from our vetted network chosen for each job: security engineers, full-stack developers, or video editors. One project lead in Kathmandu manages delivery and reviews all work before it reaches you.",
  },
  {
    question: "How does short-form clipping and distribution usually run?",
    answer:
      "Usually month to month with weekly clip drops. You send streams, podcasts, or long-form video; we agree on clip count and platforms, edit vertical clips, and publish across your accounts or our regional distribution channels.",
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
