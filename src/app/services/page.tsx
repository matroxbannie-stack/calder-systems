import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import HeroVisual from "@/components/HeroVisual";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Capabilities & Services",
  description:
    "Custom web platforms, SaaS products, APIs, cloud infrastructure, applied AI, security hardening and technical advisory, led directly by the founder.",
};

const iconProps = {
  width: 26,
  height: 26,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

type Service = {
  code: string;
  title: string;
  stackTag: string;
  description: string;
  deliverables: string[];
  icon: ReactNode;
};

const services: Service[] = [
  {
    code: "01",
    title: "Custom Web Platforms",
    stackTag: "Next.js · TypeScript · SEO",
    description:
      "Fast, accessible websites and customer-facing web applications structured around your business model and real buyer journeys.",
    deliverables: [
      "Enterprise marketing sites and client portals",
      "Next.js App Router and TypeScript front ends",
      "Technical SEO, accessibility and responsive precision",
    ],
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M3 9h18M7 6.5h.01M10 6.5h.01" />
      </svg>
    ),
  },
  {
    code: "02",
    title: "SaaS & Multi-Tenant Products",
    stackTag: "Auth · RBAC · Billing",
    description:
      "Commercial software products and multi-user platforms engineered for clean tenant isolation, smooth onboarding and long-term scale.",
    deliverables: [
      "Authentication, organization roles and permissions",
      "Executive dashboards and internal admin consoles",
      "Subscription billing, seats and entitlement logic",
    ],
    icon: (
      <svg {...iconProps}>
        <path d="M12 3l9 5-9 5-9-5z" />
        <path d="M3 13l9 5 9-5" />
      </svg>
    ),
  },
  {
    code: "03",
    title: "API & Backend Engineering",
    stackTag: "PostgreSQL · Prisma · Zod",
    description:
      "Reliable server-side architectures with strict input validation, clean relational data models and predictable error handling.",
    deliverables: [
      "Type-safe APIs with schema-level Zod validation",
      "PostgreSQL data modelling and safe migrations",
      "Structured logging, audit trails and API documentation",
    ],
    icon: (
      <svg {...iconProps}>
        <ellipse cx="12" cy="6" rx="7" ry="3" />
        <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6" />
        <path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
      </svg>
    ),
  },
  {
    code: "04",
    title: "Cloud, CI/CD & DevOps",
    stackTag: "Vercel · AWS · GitHub",
    description:
      "Production deployment pipelines and cloud infrastructure configured inside repositories and accounts that you own completely.",
    deliverables: [
      "Automated CI/CD and isolated preview environments",
      "Environment variable and secrets hygiene",
      "Health checks, error visibility and backup configuration",
    ],
    icon: (
      <svg {...iconProps}>
        <path d="M7 18a4 4 0 0 1-.5-7.97A5.5 5.5 0 0 1 17 8.5a4.75 4.75 0 0 1 0 9.5z" />
      </svg>
    ),
  },
  {
    code: "05",
    title: "Integrations & Automation",
    stackTag: "Payments · CRM · Webhooks",
    description:
      "Connect your payments, email systems, CRMs and back-office tools so operational data moves cleanly without manual re-entry.",
    deliverables: [
      "Stripe, payment gateway and transactional email setups",
      "Idempotent webhooks and reliable background jobs",
      "Reporting exports and cross-system sync pipelines",
    ],
    icon: (
      <svg {...iconProps}>
        <path d="M9 7H6a3 3 0 0 0 0 6h3M15 7h3a3 3 0 0 1 0 6h-3" />
        <path d="M8 10h8M9 17h6" />
      </svg>
    ),
  },
  {
    code: "06",
    title: "Applied AI & Workflow Systems",
    stackTag: "LLMs · Extraction · Guardrails",
    description:
      "Practical AI capabilities embedded into real business workflows with schema validation, human review queues and cost controls.",
    deliverables: [
      "Structured document parsing and intake routing",
      "Human-in-the-loop review and approval interfaces",
      "Prompt governance, fallback handling and audit logs",
    ],
    icon: (
      <svg {...iconProps}>
        <rect x="7" y="7" width="10" height="10" rx="2" />
        <path d="M9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4" />
      </svg>
    ),
  },
  {
    code: "07",
    title: "Legacy Modernization & Audits",
    stackTag: "Refactor · Migrate · Simplify",
    description:
      "Replace brittle spreadsheets, slow legacy dashboards or tangled codebases with clean, maintainable modern software.",
    deliverables: [
      "Full codebase and database bottleneck diagnosis",
      "Phased migration without breaking active operations",
      "Clean component architecture and dependency cleanup",
    ],
    icon: (
      <svg {...iconProps}>
        <path d="M4 12a8 8 0 0 1 13.7-5.7L20 8.5M20 4v4.5h-4.5" />
        <path d="M20 12a8 8 0 0 1-13.7 5.7L4 15.5M4 20v-4.5h4.5" />
      </svg>
    ),
  },
  {
    code: "08",
    title: "Security & Access Hardening",
    stackTag: "Least Privilege · Validation",
    description:
      "Practical application security built into the architecture from day one rather than patched on after a security incident.",
    deliverables: [
      "Server-side authorization and route protection",
      "Input sanitization and strict environment boundaries",
      "Admin audit visibility and NDA-aligned workflows",
    ],
    icon: (
      <svg {...iconProps}>
        <path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3z" />
        <path d="M9.5 12l2 2 3.5-4" />
      </svg>
    ),
  },
  {
    code: "09",
    title: "Technical Advisory & Scoping",
    stackTag: "Architecture · Roadmaps",
    description:
      "Senior architectural clarity before you commit major capital—helping founders make sound build-versus-buy and scope decisions.",
    deliverables: [
      "Written architecture and technology trade-off reviews",
      "Phased delivery roadmap and milestone breakdown",
      "Vendor, stack and database schema evaluation",
    ],
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="12" r="8" />
        <path d="M15.5 8.5l-2 5-5 2 2-5z" />
      </svg>
    ),
  },
];

const stackLayers = [
  {
    code: "01",
    layer: "Frontend & Interface",
    items: "Next.js App Router · React · TypeScript · Tailwind CSS · Framer Motion · Accessible UI",
    note: "Built for fast initial rendering, clean semantic markup and predictable responsiveness across desktop, tablet and mobile.",
  },
  {
    code: "02",
    layer: "Backend & Validation",
    items: "Node.js · Route Handlers · Zod Schemas · Auth & Role Guards · Nodemailer SMTP",
    note: "Every external payload is validated on the server with clear status codes, safe error handling and zero silent failures.",
  },
  {
    code: "03",
    layer: "Database & Persistence",
    items: "PostgreSQL (Neon / Managed) · Prisma ORM · Relational Modelling · Safe Migrations",
    note: "Normalized schemas designed for data integrity, clean indexing and straightforward reporting as your product grows.",
  },
  {
    code: "04",
    layer: "Deployment & Operations",
    items: "GitHub · Vercel · AWS · Automated CI/CD · Environment Isolation",
    note: "Every repository, database and cloud account is set up cleanly so your organization owns the entire stack.",
  },
];

const standardInclusions = [
  {
    title: "100% Client IP & Account Ownership",
    description:
      "Your repositories, cloud projects, domains and databases live under accounts you own and control from the start.",
  },
  {
    title: "Direct Founder & CEO Execution",
    description:
      "Every technical decision is scoped, built and reviewed directly by the Founder & CEO—never delegated to anonymous layers.",
  },
  {
    title: "Written Architecture Reasoning",
    description:
      "Key schema, security and stack choices are documented plainly so future engineers understand why systems work the way they do.",
  },
  {
    title: "End-to-End Type & Schema Safety",
    description:
      "Strict TypeScript paired with server-side Zod validation eliminates entire classes of runtime surprises before release.",
  },
  {
    title: "Clean Environment & Secret Hygiene",
    description:
      "Credentials are isolated in environment variables, never committed to source control, and verified before production cutover.",
  },
  {
    title: "Structured Handover & Walkthrough",
    description:
      "Every launch concludes with a live walkthrough, admin console training and clear operational runbooks.",
  },
];

const capabilityBundles = [
  {
    code: "01",
    name: "Executive Web & Lead System",
    includes: "Custom Web Platform + Validated Intake + Branded Email Routing + Admin Console",
    idealFor:
      "Consultancies, B2B firms and ventures needing an authoritative presence with real database-backed lead capture.",
  },
  {
    code: "02",
    name: "Commercial SaaS Launch",
    includes: "Multi-Tenant App + PostgreSQL Backend + Auth, RBAC & Billing + CI/CD Deployment",
    idealFor:
      "Founders turning a validated product concept into a production-ready software business.",
  },
  {
    code: "03",
    name: "Ongoing Systems Engineering",
    includes: "Integrations + Modernization + Security Hardening + Direct Technical Advisory",
    idealFor:
      "Growing companies that want senior full-stack execution without building a large internal overhead.",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-linear-to-b from-midnight via-[#0A1530] to-midnight py-24 text-cream lg:py-32">
        <div className="bg-grid-dark pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute -left-24 top-0 h-96 w-96 rounded-full bg-terracotta/30 blur-[140px]" />
        <div className="pointer-events-none absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-sage/30 blur-[140px]" />

        <div className="container-grid relative">
          <HeroVisual variant="services" />

          <div className="xl:max-w-[640px]">
            <Reveal>
              <p className="eyebrow !text-cream/50">Capabilities &amp; Services</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.1] text-cream md:text-6xl">
                Engineering for{" "}
                <span className="bg-linear-to-r from-[#60A5FA] to-[#2DD4BF] bg-clip-text text-transparent">
                  products that need to perform.
                </span>
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-cream/70">
                Nine focused engineering capabilities, each scoped and delivered
                directly under the {siteConfig.ceoTitle}. Engage us for a single
                critical layer or complete end-to-end delivery.
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-terracotta px-8 py-4 text-sm font-medium text-white shadow-[0_12px_40px_-8px_rgba(37,99,235,0.8)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-terracotta-dark hover:shadow-[0_0_60px_-4px_rgba(96,165,250,1)] active:scale-[0.97]"
                >
                  Initiate a Project
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    &rarr;
                  </span>
                </Link>
                <Link
                  href="/process"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-4 text-sm font-medium text-cream transition-all duration-300 hover:-translate-y-0.5 hover:border-[#60A5FA]/70 hover:bg-white/10 hover:shadow-[0_0_44px_-6px_rgba(96,165,250,0.8)]"
                >
                  See Delivery Process
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Capabilities grid */}
      <section className="relative overflow-hidden border-b border-taupe bg-alabaster py-20 lg:py-28">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-50" />
        <div className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-terracotta/15 blur-[140px]" />
        <div className="pointer-events-none absolute -bottom-24 left-0 h-80 w-80 rounded-full bg-sage/15 blur-[140px]" />

        <div className="container-grid relative">
          <SectionHeading
            eyebrow="What we build"
            title="Clear scope, senior execution."
            description="Every capability ships with written deliverables, agreed milestones and clean architectural handover."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <Reveal key={service.code} delay={(index % 3) * 0.06} className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-taupe bg-white p-7 shadow-[0_8px_30px_-12px_rgba(8,16,31,0.12)] transition-all duration-300 hover:-translate-y-2 hover:border-[#60A5FA]/60 hover:shadow-[0_26px_60px_-16px_rgba(96,165,250,0.55)]">
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-linear-to-r from-transparent via-[#60A5FA] to-[#2DD4BF] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="flex items-start justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-limestone text-terracotta transition-all duration-300 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-terracotta group-hover:text-white group-hover:shadow-[0_0_30px_2px_rgba(96,165,250,0.75)]">
                      {service.icon}
                    </span>
                    <span className="font-mono text-xs text-sage transition-colors duration-300 group-hover:text-[#2563EB]">
                      {service.code}
                    </span>
                  </div>

                  <h2 className="mt-6 text-xl font-semibold text-charcoal">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {service.description}
                  </p>

                  <ul className="mt-6 flex-1 space-y-3 border-t border-taupe pt-5">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm text-charcoal"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sage/15 text-sage">
                          <svg
                            width="12"
                            height="12"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M5 12.5l4.5 4.5L19 7.5" />
                          </svg>
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 border-t border-taupe pt-4">
                    <span className="inline-block rounded-full bg-limestone px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-charcoal transition-all duration-300 group-hover:bg-[#60A5FA]/15 group-hover:text-[#1D4ED8]">
                      {service.stackTag}
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Stack Matrix */}
      <section className="relative overflow-hidden bg-linear-to-b from-midnight via-[#0A1530] to-midnight py-20 text-cream lg:py-28">
        <div className="bg-grid-dark pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-terracotta/25 blur-[140px]" />
        <div className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-sage/25 blur-[140px]" />

        <div className="container-grid relative">
          <Reveal>
            <p className="eyebrow !text-cream/50">Architecture Stack</p>
            <h2 className="mt-3 max-w-2xl text-3xl font-semibold leading-tight text-cream md:text-4xl">
              Built on proven, maintainable foundations.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-cream/70">
              We avoid short-lived hype frameworks in favour of strongly typed,
              widely supported tools that remain reliable years after launch.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {stackLayers.map((layer, index) => (
              <Reveal key={layer.code} delay={(index % 2) * 0.08} className="h-full">
                <div className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-[#60A5FA]/60 hover:bg-white/10 hover:shadow-[0_24px_60px_-18px_rgba(96,165,250,0.6)]">
                  <div className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-linear-to-b from-[#60A5FA] to-[#2DD4BF] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <span className="font-mono text-xs text-[#60A5FA]">
                    {layer.code}
                  </span>
                  <h3 className="mt-3 text-xl font-semibold text-cream">
                    {layer.layer}
                  </h3>
                  <p className="mt-2 font-mono text-xs leading-relaxed text-[#2DD4BF]">
                    {layer.items}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-cream/70">
                    {layer.note}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Included as Standard + How Capabilities Combine */}
      <section className="relative overflow-hidden border-b border-taupe bg-alabaster py-20 lg:py-28">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-40" />

        <div className="container-grid relative">
          <SectionHeading
            eyebrow="Standard of delivery"
            title="Included in every engagement."
            description="Fundamental engineering practices are never treated as optional upgrades."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {standardInclusions.map((item, index) => (
              <Reveal key={item.title} delay={(index % 3) * 0.06} className="h-full">
                <div className="group relative h-full overflow-hidden rounded-2xl border border-taupe bg-white p-7 shadow-[0_8px_30px_-12px_rgba(8,16,31,0.08)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#60A5FA]/60 hover:shadow-[0_24px_55px_-16px_rgba(96,165,250,0.5)]">
                  <div className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-linear-to-b from-[#60A5FA] to-[#2DD4BF] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <h3 className="text-lg font-semibold text-charcoal">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-20">
            <SectionHeading
              eyebrow="Common combinations"
              title="How capabilities come together."
              description="Most client engagements combine several layers into one cohesive release."
            />

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {capabilityBundles.map((bundle, index) => (
                <Reveal key={bundle.code} delay={index * 0.06} className="h-full">
                  <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-taupe bg-limestone/60 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#60A5FA]/60 hover:bg-white hover:shadow-[0_24px_55px_-16px_rgba(96,165,250,0.5)]">
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-linear-to-r from-transparent via-[#60A5FA] to-[#2DD4BF] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <div>
                      <span className="font-mono text-xs text-sage">
                        {bundle.code}
                      </span>
                      <h3 className="mt-3 text-xl font-semibold text-charcoal">
                        {bundle.name}
                      </h3>
                      <p className="mt-2 font-mono text-xs leading-relaxed text-terracotta">
                        {bundle.includes}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-muted">
                        {bundle.idealFor}
                      </p>
                    </div>
                    <div className="mt-6 border-t border-taupe pt-4">
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 text-sm font-medium text-terracotta transition-all duration-300 hover:translate-x-1 hover:text-terracotta-dark"
                      >
                        Scope this build &rarr;
                      </Link>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-linear-to-b from-midnight via-[#0A1530] to-midnight py-20 text-cream lg:py-24">
        <div className="bg-grid-dark pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-terracotta/30 blur-[140px]" />
        <div className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-sage/30 blur-[140px]" />

        <div className="container-grid relative">
          <div className="flex flex-col gap-8 rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all duration-500 hover:border-[#60A5FA]/50 hover:shadow-[0_30px_80px_-20px_rgba(96,165,250,0.5)] md:flex-row md:items-center md:justify-between md:p-12">
            <div className="max-w-xl">
              <h2 className="text-3xl font-semibold leading-tight text-cream md:text-4xl">
                Not sure which combination fits your product?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-cream/70">
                Share a short brief. The {siteConfig.ceoTitle} will reply
                personally within 24 hours with a clear architectural
                recommendation.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/work"
                className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-4 text-sm font-medium text-cream transition-all duration-300 hover:-translate-y-0.5 hover:border-[#60A5FA]/70 hover:bg-white/10 hover:shadow-[0_0_44px_-6px_rgba(96,165,250,0.8)]"
              >
                View Selected Work
              </Link>
              <Link
                href="/contact"
                className="group inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-terracotta px-8 py-4 text-sm font-medium text-white shadow-[0_12px_40px_-8px_rgba(37,99,235,0.8)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-terracotta-dark hover:shadow-[0_0_60px_-4px_rgba(96,165,250,1)] active:scale-[0.97]"
              >
                Start a conversation
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  &rarr;
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}