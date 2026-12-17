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

export const securityChecklist = [
  {
    title: "Web apps & APIs",
    detail: "Authorization bypasses (IDOR), injection paths, validation gaps, and error leakage.",
  },
  {
    title: "Auth & sessions",
    detail: "Token handling, cookie flags, OAuth callbacks, and privilege boundaries.",
  },
  {
    title: "Infrastructure & headers",
    detail: "Cloud bucket permissions, CORS/CSP policies, TLS, and environment secret hygiene.",
  },
  {
    title: "Dependencies & supply chain",
    detail: "Outdated packages, known CVEs, and risky client-side bundle exposure.",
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
    title: "[TODO: Client Web App / Platform Name]",
    category: "Project delivery",
    problem:
      "TODO: Describe the client bottleneck—manual operations, slow legacy tooling, or an unshipped product idea.",
    built:
      "TODO: Summarize the application, APIs, dashboards, or automation we designed and shipped.",
    outcome:
      "TODO: Add verified outcome metrics (time saved, launch date, or adoption numbers once approved by client).",
  },
  {
    id: "project-2",
    title: "[TODO: Dedicated Engineering Team Engagement]",
    category: "Dedicated team",
    problem:
      "TODO: Describe the engineering capacity gap or roadmap backlog the client needed to unblock.",
    built:
      "TODO: Outline the embedded team setup, sprint cadence, and core modules delivered.",
    outcome:
      "TODO: Add verified delivery cadence or release milestones from the engagement.",
  },
  {
    id: "project-3",
    title: "[TODO: Pre-Launch Security & Architecture Review]",
    category: "Security check",
    problem:
      "TODO: Describe the upcoming launch, compliance review, or auth/API surface that needed hardening.",
    built:
      "TODO: Summarize the audit scope, remediation patches, and verification pass.",
    outcome:
      "TODO: Add verified issues resolved and launch readiness result.",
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
      "Software consulting, engineering delivery, and security checks are our core technical business. Our short-form media network is how we also help creators, podcasts, and brands distribute content at scale—and it keeps our team sharp on real-world audience growth.",
  },
  {
    question: "Can we hire UMAV for just a security check or consulting audit?",
    answer:
      "Yes. Many clients start with a 1–2 week architecture review or pre-launch security check. You receive a clear written report and a walkthrough call, with zero pressure to sign a longer retainer.",
  },
  {
    question: "How do dedicated teams and outsourcing engagements work?",
    answer:
      "Our engineers join your existing tools—Slack, Linear, Jira, and GitHub—and ship pull requests on a predictable weekly cadence. We handle web applications, internal tools, dashboards, and automation.",
  },
  {
    question: "What does a security check include, and what do we get at the end?",
    answer:
      "We inspect your application code, auth and role logic, API endpoints, dependencies, and hosting/DNS configuration. You get a prioritized report with reproduction steps, fix guidance or patches, and a re-check after your team applies them.",
  },
  {
    question: "How does your short-form media distribution work?",
    answer:
      "You share long-form podcasts, streams, interviews, or brand video. We identify strong moments, edit platform-native short clips, and distribute them across our network of channels with regional reach—without relying on a single account.",
  },
  {
    question: "What happens after I submit the contact form?",
    answer:
      "A senior member of our team reads your note and replies directly—usually within one business day—to set up a short call or ask any clarifying questions. You can also email info@umavmedia.com directly.",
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
