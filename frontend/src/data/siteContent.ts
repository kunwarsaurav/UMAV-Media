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
    title: "Software consulting",
    summary:
      "Practical advice on architecture, technical trade-offs, and product scope before your team commits months of engineering time.",
    deliverables:
      "Written architecture notes, codebase review, prioritized technical roadmap, and direct working sessions with your founders or leads.",
    engagement: "1–2 week audit or ongoing advisory",
    details: [
      "Codebase and database bottleneck reviews for growing products",
      "Build-vs-buy decisions and third-party integration planning",
      "System architecture diagrams and milestone scoping for new builds",
    ],
  },
  {
    id: "outsourcing",
    title: "Outsourcing & dedicated teams",
    summary:
      "Reliable engineers embedded directly into your Slack, Linear, and GitHub workflow to ship web apps, internal tools, and automation.",
    deliverables:
      "Weekly shipped PRs, clean documentation, shared issue tracking, and direct daily communication with the engineers writing the code.",
    engagement: "Monthly dedicated team or fractional squad",
    details: [
      "Full-stack web applications (Next.js, React, Node.js, Python, Postgres)",
      "Internal admin dashboards, billing workflows, and data pipelines",
      "Maintenance, test coverage, and steady feature velocity without hiring overhead",
    ],
  },
  {
    id: "projects",
    title: "Project delivery",
    summary:
      "You bring the business problem; we scope, design, build, test, and launch the software end to end with clear milestones.",
    deliverables:
      "Production web app or platform, automated tests, deployment setup, and clean source handoff to your team.",
    engagement: "Fixed-scope project (typically 4–12 weeks)",
    details: [
      "Customer-facing SaaS products, marketing platforms, and portals",
      "Custom workflow automation connecting CRMs, payments, and APIs",
      "Clear weekly demos so there are no surprises at launch",
    ],
  },
  {
    id: "security",
    title: "Security checks",
    summary:
      "Focused application and infrastructure reviews that catch real risks early—written in plain language your engineers can act on immediately.",
    deliverables:
      "Prioritized findings report with reproduction steps, concrete code/config fixes, and a follow-up verification pass.",
    engagement: "Pre-launch or quarterly security check",
    details: [
      "Authentication, session management, and role/permission boundaries",
      "API authorization, input validation, and rate-limiting gaps",
      "Dependency vulnerabilities, exposed secrets, DNS, CORS, and cloud policies",
    ],
  },
];

export const processSteps = [
  {
    step: "01",
    title: "Discover",
    description:
      "We read the existing code, talk through business constraints, and agree on what actually needs to be solved.",
  },
  {
    step: "02",
    title: "Plan",
    description:
      "We map out the architecture, security boundaries, milestones, and fixed or monthly scope before writing production code.",
  },
  {
    step: "03",
    title: "Build",
    description:
      "We ship in small, reviewable increments with regular check-ins—or run the clipping and distribution workflow for media campaigns.",
  },
  {
    step: "04",
    title: "Support",
    description:
      "We stay around for handover, verification checks, ongoing iteration, and performance tracking after launch.",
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

export interface CaseStudyPlaceholder {
  id: string;
  title: string;
  category: string;
  problem: string;
  built: string;
  outcome: string;
}

export const projectPlaceholders: CaseStudyPlaceholder[] = [
  {
    id: "project-1",
    title: "[TODO: Client Web App]",
    category: "Project delivery",
    problem: "TODO: Client bottleneck or unshipped product scope.",
    built: "TODO: Web app, APIs, or internal tool delivered.",
    outcome: "TODO: Approved time-saved or adoption result.",
  },
  {
    id: "project-2",
    title: "[TODO: Dedicated Team]",
    category: "Dedicated team",
    problem: "TODO: Engineering capacity or roadmap backlog.",
    built: "TODO: Embedded squad and weekly shipped milestones.",
    outcome: "TODO: Release cadence or delivery outcome.",
  },
  {
    id: "project-3",
    title: "[TODO: Security Audit]",
    category: "Security check",
    problem: "TODO: Auth, API, or infra surface before launch.",
    built: "TODO: Code + config audit with patch handoff.",
    outcome: "TODO: Verified fixes and launch sign-off.",
  },
];

export const whyUmavReasons = [
  {
    title: "Small senior team",
    description:
      "You work with the people actually designing, reviewing, and writing the software—not layers of account managers.",
  },
  {
    title: "Direct communication",
    description:
      "Plain answers, clear tradeoffs, and weekly progress you can click through and test yourself.",
  },
  {
    title: "Engineering plus real audience understanding",
    description:
      "Running our own media network means we know how products get discovered and adopted—not just how code compiles.",
  },
  {
    title: "Security-minded by default",
    description:
      "Auth boundaries, input validation, and dependency hygiene are part of every build, not an expensive afterthought.",
  },
  {
    title: "Flexible engagement",
    description:
      "Start with a focused security check or consulting sprint before committing to a full project or monthly team.",
  },
];

export const homeFaqs: FaqItem[] = [
  {
    question: "How do the technology and media arms work together?",
    answer:
      "Software consulting, engineering delivery, and security checks are our core business. Our short-form media network helps creators and brands grow reach—and keeps our team sharp on real-world audience adoption.",
  },
  {
    question: "Can we start with just a security check or consulting sprint?",
    answer:
      "Yes. Many clients start with a 1–2 week architecture review or pre-launch security check. You receive a clear written report and walkthrough call with zero obligation to sign a retainer.",
  },
  {
    question: "How do dedicated engineering teams integrate with us?",
    answer:
      "Our engineers join your Slack, Linear or Jira, and GitHub to ship PRs weekly across web apps, internal dashboards, and workflow automation.",
  },
  {
    question: "How does your short-form media distribution work?",
    answer:
      "You share long-form podcasts, streams, or video. We select strong moments, edit platform-native clips, and publish across aligned regional channels rather than relying on one account.",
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
