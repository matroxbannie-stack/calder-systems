import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import HeroVisual from "@/components/HeroVisual";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Domain-aware software engineering for fintech, healthcare, B2B SaaS, commerce, logistics, education, proptech, applied AI and professional services, led directly by the founder.",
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

type Industry = {
  code: string;
  title: string;
  focus: string;
  description: string;
  needs: string[];
  icon: ReactNode;
};

const industries: Industry[] = [
  {
    code: "01",
    title: "Fintech & Payments",
    focus: "Auditability & Correctness",
    description:
      "Financial products and payment platforms where transaction integrity, reconciliation clarity and access control take priority over rushed releases.",
    needs: [
      "Payment orchestration and ledger integrations",
      "Role-based permissions and immutable audit trails",
      "Idempotent webhooks and validated transaction flows",
    ],
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="6" width="18" height="12" rx="2" />
        <path d="M3 10h18M7 15h3" />
      </svg>
    ),
  },
  {
    code: "02",
    title: "Healthcare Technology",
    focus: "Privacy & Access Control",
    description:
      "Clinical portals, booking systems and patient-facing tools designed around sensitive records, clean boundaries and dependable daily workflows.",
    needs: [
      "Appointment scheduling and intake workflows",
      "Scoped record access and encrypted document handling",
      "Clear, accessible interfaces for patients and staff",
    ],
    icon: (
      <svg {...iconProps}>
        <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
        <path d="M12 9v5M9.5 11.5h5" />
      </svg>
    ),
  },
  {
    code: "03",
    title: "B2B SaaS & Cloud Products",
    focus: "Multi-Tenant Architecture",
    description:
      "Subscription software and commercial web platforms engineered for clean tenant isolation, smooth onboarding and long-term maintainability.",
    needs: [
      "Multi-tenant data models and organization workspaces",
      "Subscription billing, seats and entitlement logic",
      "Executive dashboards and internal admin consoles",
    ],
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="4" width="18" height="6" rx="1.5" />
        <rect x="3" y="14" width="18" height="6" rx="1.5" />
        <path d="M7 7h.01M7 17h.01M11 7h6M11 17h6" />
      </svg>
    ),
  },
  {
    code: "04",
    title: "E-commerce & Retail",
    focus: "Speed & Order Accuracy",
    description:
      "High-speed storefronts and back-office commerce systems that keep catalogues, pricing tiers, inventory and fulfillment tightly synchronized.",
    needs: [
      "Custom B2C and B2B storefronts with clean checkout",
      "Real-time stock allocation and order management",
      "Payment gateways, shipping APIs and transactional email",
    ],
    icon: (
      <svg {...iconProps}>
        <path d="M5 8h14l-1 12H6z" />
        <path d="M9 8a3 3 0 0 1 6 0" />
      </svg>
    ),
  },
  {
    code: "05",
    title: "Logistics & Operations",
    focus: "Operational Visibility",
    description:
      "Internal operations software and telemetry dashboards that replace fragmented spreadsheets with a single, structured source of truth.",
    needs: [
      "Dispatch, shipment tracking and exception dashboards",
      "Automated status updates and operational alerts",
      "Reporting built on normalized relational data models",
    ],
    icon: (
      <svg {...iconProps}>
        <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z" />
        <circle cx="7" cy="18" r="1.8" />
        <circle cx="17" cy="18" r="1.8" />
      </svg>
    ),
  },
  {
    code: "06",
    title: "Education & EdTech",
    focus: "Structured Delivery",
    description:
      "Learning portals, cohort platforms and administrative tools that stay effortless for learners and predictable for academic teams.",
    needs: [
      "Course, cohort enrolment and progress tracking",
      "Instructor review tools and administrative consoles",
      "Clean, responsive performance across everyday devices",
    ],
    icon: (
      <svg {...iconProps}>
        <path d="M2 9l10-5 10 5-10 5z" />
        <path d="M6 11.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5" />
      </svg>
    ),
  },
  {
    code: "07",
    title: "Real Estate & PropTech",
    focus: "Listing & Deal Workflows",
    description:
      "Property platforms, tenant portals and deal management tools connecting search, document exchange and scheduling in one system.",
    needs: [
      "Fast search, map filtering and property detail views",
      "Tenant, owner and agency role-separated portals",
      "Digital document checklists and inquiry routing",
    ],
    icon: (
      <svg {...iconProps}>
        <path d="M3 21h18M5 21V8l7-4 7 4v13" />
        <path d="M9 21v-6h6v6M9 10h1M14 10h1M9 13h1M14 13h1" />
      </svg>
    ),
  },
  {
    code: "08",
    title: "AI & Workflow Automation",
    focus: "Controlled Intelligence",
    description:
      "Practical AI integrations and internal automation pipelines with human review, structured outputs and strict guardrails against silent errors.",
    needs: [
      "Document extraction, classification and summarization",
      "Structured approval queues with human-in-the-loop review",
      "Predictable API orchestration and cost-controlled usage",
    ],
    icon: (
      <svg {...iconProps}>
        <rect x="7" y="7" width="10" height="10" rx="2" />
        <path d="M9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4" />
      </svg>
    ),
  },
  {
    code: "09",
    title: "Professional Services",
    focus: "Client Trust & Clarity",
    description:
      "Client portals, structured intake workflows and bespoke corporate websites built to reflect the real calibre of the firm behind them.",
    needs: [
      "Secure client portals and milestone document exchange",
      "Validated intake forms with automated email routing",
      "Authoritative, fast marketing sites with clean SEO",
    ],
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="8" width="18" height="12" rx="2" />
        <path d="M9 8V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" />
      </svg>
    ),
  },
];

const sectorControls = [
  {
    code: "01",
    title: "Data Sensitivity & Access Boundaries",
    description:
      "Least-privilege permissions, scoped API endpoints and clean separation between public interfaces, client data and executive admin consoles.",
  },
  {
    code: "02",
    title: "Transactional Integrity",
    description:
      "Schema-level validation on both client and server, idempotent webhook handling and traceable state transitions for financial or booking workflows.",
  },
  {
    code: "03",
    title: "Operational Maintainability",
    description:
      "Normalized PostgreSQL schemas, strict TypeScript contracts and readable codebases your internal team or future hires can operate without friction.",
  },
  {
    code: "04",
    title: "Interface Discipline Under Load",
    description:
      "Workflows designed for the people who actually use them daily—operators, clinicians, buyers and administrators—without visual clutter.",
  },
];

const industryExamples = [
  {
    sector: "Fintech & Payments",
    name: "Ledgerline",
    scope: "Payments Orchestration",
    summary:
      "Structured transaction routing, clear settlement state tracking and strict validation across payment workflows.",
  },
  {
    sector: "Healthcare Technology",
    name: "CareBridge",
    scope: "Secure Records Platform",
    summary:
      "Role-scoped patient and staff workflows built around careful data handling and dependable scheduling.",
  },
  {
    sector: "Logistics & Operations",
    name: "RouteWise",
    scope: "Logistics Telemetry",
    summary:
      "Centralized operational visibility replacing manual tracking spreadsheets with live status reporting.",
  },
];

const readinessChecks = [
  {
    title: "Regulatory & Privacy Scope",
    description:
      "We clarify data residency, retention, NDA requirements and role boundaries before designing the database schema.",
  },
  {
    title: "Legacy & Third-Party Dependencies",
    description:
      "Existing ERPs, payment gateways, authentication providers and email pipelines are mapped early to avoid late surprises.",
  },
  {
    title: "Real Operator Workflows",
    description:
      "Every screen is structured around the actual sequence of approvals, exceptions and daily tasks your team handles.",
  },
];

export default function IndustriesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-linear-to-b from-midnight via-[#0A1530] to-midnight py-24 text-cream lg:py-32">
        <div className="bg-grid-dark pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute -left-24 top-0 h-96 w-96 rounded-full bg-terracotta/30 blur-[140px]" />
        <div className="pointer-events-none absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-sage/30 blur-[140px]" />

        <div className="container-grid relative">
          <HeroVisual variant="industries" />

          <div className="xl:max-w-[640px]">
            <Reveal>
              <p className="eyebrow !text-cream/50">Industries</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.1] text-cream md:text-6xl">
                Built around{" "}
                <span className="bg-linear-to-r from-[#60A5FA] to-[#2DD4BF] bg-clip-text text-transparent">
                  how your sector operates.
                </span>
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-cream/70">
                Every industry carries its own regulatory, operational and data
                constraints. The {siteConfig.ceoTitle} evaluates yours before
                recommending a single architecture decision.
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
                  href="/work"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-4 text-sm font-medium text-cream transition-all duration-300 hover:-translate-y-0.5 hover:border-[#60A5FA]/70 hover:bg-white/10 hover:shadow-[0_0_44px_-6px_rgba(96,165,250,0.8)]"
                >
                  Explore Selected Work
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Industries grid */}
      <section className="relative overflow-hidden border-b border-taupe bg-alabaster py-20 lg:py-28">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-50" />
        <div className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-terracotta/15 blur-[140px]" />
        <div className="pointer-events-none absolute -bottom-24 left-0 h-80 w-80 rounded-full bg-sage/15 blur-[140px]" />

        <div className="container-grid relative">
          <SectionHeading
            eyebrow="Sectors we serve"
            title="Domain-aware engineering across nine core verticals."
            description="The systems and constraints we regularly architect for. If your product sits across two sectors, we structure the architecture to fit both."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry, index) => (
              <Reveal key={industry.code} delay={(index % 3) * 0.06} className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-taupe bg-white p-7 shadow-[0_8px_30px_-12px_rgba(8,16,31,0.12)] transition-all duration-300 hover:-translate-y-2 hover:border-[#60A5FA]/60 hover:shadow-[0_26px_60px_-16px_rgba(96,165,250,0.55)]">
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-linear-to-r from-transparent via-[#60A5FA] to-[#2DD4BF] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="flex items-start justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-limestone text-terracotta transition-all duration-300 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-terracotta group-hover:text-white group-hover:shadow-[0_0_30px_2px_rgba(96,165,250,0.75)]">
                      {industry.icon}
                    </span>
                    <span className="font-mono text-xs text-sage transition-colors duration-300 group-hover:text-[#2563EB]">
                      {industry.code}
                    </span>
                  </div>

                  <h2 className="mt-6 text-xl font-semibold text-charcoal">
                    {industry.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {industry.description}
                  </p>

                  <ul className="mt-6 flex-1 space-y-3 border-t border-taupe pt-5">
                    {industry.needs.map((item) => (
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
                      Focus: {industry.focus}
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Cross-Sector Engineering Controls */}
      <section className="relative overflow-hidden bg-linear-to-b from-midnight via-[#0A1530] to-midnight py-20 text-cream lg:py-28">
        <div className="bg-grid-dark pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-terracotta/25 blur-[140px]" />
        <div className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-sage/25 blur-[140px]" />

        <div className="container-grid relative">
          <Reveal>
            <p className="eyebrow !text-cream/50">Engineering Standards</p>
            <h2 className="mt-3 max-w-2xl text-3xl font-semibold leading-tight text-cream md:text-4xl">
              How we adapt architecture to sector risk.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-cream/70">
              Different industries fail in different ways. Every system we build
              incorporates the controls required by its operating environment.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {sectorControls.map((control, index) => (
              <Reveal key={control.code} delay={(index % 2) * 0.08} className="h-full">
                <div className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-[#60A5FA]/60 hover:bg-white/10 hover:shadow-[0_24px_60px_-18px_rgba(96,165,250,0.6)]">
                  <div className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-linear-to-b from-[#60A5FA] to-[#2DD4BF] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <span className="font-mono text-xs text-[#60A5FA]">
                    {control.code}
                  </span>
                  <h3 className="mt-3 text-xl font-semibold text-cream">
                    {control.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-cream/70">
                    {control.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Industry Implementations + Pre-Build Readiness */}
      <section className="relative overflow-hidden border-b border-taupe bg-alabaster py-20 lg:py-28">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-40" />

        <div className="container-grid relative">
          <SectionHeading
            eyebrow="Applied work"
            title="Industry systems in practice."
            description="Examples of sector-focused engineering from our portfolio, alongside what we clarify before writing production code."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {industryExamples.map((example, index) => (
              <Reveal key={example.name} delay={index * 0.06} className="h-full">
                <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-taupe bg-white p-7 shadow-[0_8px_30px_-12px_rgba(8,16,31,0.08)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#60A5FA]/60 hover:shadow-[0_24px_55px_-16px_rgba(96,165,250,0.5)]">
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-linear-to-r from-transparent via-[#60A5FA] to-[#2DD4BF] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-sage">
                      {example.sector}
                    </p>
                    <h3 className="mt-3 text-2xl font-semibold text-charcoal">
                      {example.name}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-terracotta">
                      {example.scope}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-muted">
                      {example.summary}
                    </p>
                  </div>
                  <div className="mt-6 border-t border-taupe pt-4">
                    <Link
                      href="/work"
                      className="inline-flex items-center gap-2 text-sm font-medium text-terracotta transition-all duration-300 hover:translate-x-1 hover:text-terracotta-dark"
                    >
                      View in portfolio &rarr;
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {readinessChecks.map((check, index) => (
              <Reveal key={check.title} delay={index * 0.06} className="h-full">
                <div className="group relative h-full overflow-hidden rounded-2xl border border-taupe bg-limestone/60 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#60A5FA]/60 hover:bg-white hover:shadow-[0_24px_55px_-16px_rgba(96,165,250,0.5)]">
                  <div className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-linear-to-b from-[#60A5FA] to-[#2DD4BF] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <h3 className="text-lg font-semibold text-charcoal">
                    {check.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {check.description}
                  </p>
                </div>
              </Reveal>
            ))}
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
                Operating in a specialized sector?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-cream/70">
                Share a short technical brief. The {siteConfig.ceoTitle}{" "}
                reviews every inquiry directly and responds within 24 hours.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/process"
                className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-4 text-sm font-medium text-cream transition-all duration-300 hover:-translate-y-0.5 hover:border-[#60A5FA]/70 hover:bg-white/10 hover:shadow-[0_0_44px_-6px_rgba(96,165,250,0.8)]"
              >
                See Our Process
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