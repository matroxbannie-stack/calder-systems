import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import HeroVisual from "@/components/HeroVisual";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Process",
  description:
    "How an engagement runs: discovery, written scope, weekly reviewed builds, launch and ongoing support, led directly by the CEO.",
};

type Step = {
  code: string;
  title: string;
  description: string;
  ourRole: string;
  yourRole: string;
  outputs: string[];
  icon: ReactNode;
};

const steps: Step[] = [
  {
    code: "01",
    title: "Discovery",
    description:
      "A focused call to understand your goals, users, constraints and what success looks like. The CEO leads it personally.",
    ourRole:
      "Ask precise questions, challenge assumptions and give an honest view on whether we are the right fit.",
    yourRole:
      "Share the business context, current tools and any deadlines or budget boundaries that matter.",
    outputs: [
      "Clear view of the problem",
      "Constraints and risks identified",
      "Honest fit assessment",
    ],
    icon: (
      <>
        <circle cx="11" cy="11" r="6" />
        <path d="M20 20l-4.5-4.5" />
      </>
    ),
  },
  {
    code: "02",
    title: "Scope & Architecture",
    description:
      "Deliverables, milestones, assumptions and the technical approach are written down and agreed before any build begins.",
    ourRole:
      "Prepare the written scope, data model and architecture outline, and record the reasoning behind key decisions.",
    yourRole:
      "Review the scope, confirm priorities and approve the proposal before development starts.",
    outputs: [
      "Written scope document",
      "Architecture outline",
      "Milestones and assumptions",
      "Written proposal for approval",
    ],
    icon: (
      <>
        <path d="M7 3h7l4 4v14H7z" />
        <path d="M14 3v4h4M10 12h5M10 16h5" />
      </>
    ),
  },
  {
    code: "03",
    title: "Build in Weekly Reviews",
    description:
      "Delivery runs in short cycles. Every week you see working software, give feedback and approve the next step.",
    ourRole:
      "Build in small reviewable increments with typed, validated and tested code, and flag risks early.",
    yourRole:
      "Review each build, give feedback and approve changes before they are made.",
    outputs: [
      "Weekly reviewed builds",
      "Typed, validated, tested code",
      "Changes agreed before they are built",
      "Security basics from the first milestone",
    ],
    icon: (
      <>
        <path d="M9 8l-4 4 4 4M15 8l4 4-4 4" />
        <path d="M13 6l-2 12" />
      </>
    ),
  },
  {
    code: "04",
    title: "Launch & Hand-over",
    description:
      "Deployment into accounts you control, followed by documentation so your team can run and extend the system.",
    ourRole:
      "Test, deploy, configure environments and document the system so nothing depends on one person's memory.",
    yourRole:
      "Provide or create the accounts for hosting and domains, and confirm the system meets the agreed criteria.",
    outputs: [
      "Production deployment",
      "Documented hand-over",
      "Source, repositories and cloud accounts in your name",
    ],
    icon: (
      <>
        <path d="M12 3c3.5 2 5.5 5.5 5.5 9.5L12 16l-5.5-3.5C6.5 8.5 8.5 5 12 3z" />
        <path d="M9 17l-2 4M15 17l2 4" />
        <circle cx="12" cy="10" r="1.5" />
      </>
    ),
  },
  {
    code: "05",
    title: "Support & Evolution",
    description:
      "Fixes, improvements and new features after go-live, through a retainer or focused advisory, whichever suits you.",
    ourRole:
      "Monitor, fix and improve the system, and plan new features in the same written, reviewed way.",
    yourRole:
      "Report issues, share how the product is used and decide what should be built next.",
    outputs: [
      "Fixes and improvements",
      "Room to extend the product",
      "Continuity with the team that built it",
    ],
    icon: (
      <>
        <path d="M20 12a8 8 0 1 1-2.3-5.7" />
        <path d="M20 4v5h-5" />
      </>
    ),
  },
];

const principles = [
  {
    title: "Written before built",
    text: "Nothing is built without an agreed written scope.",
  },
  {
    title: "Visible every week",
    text: "You see working software, not status reports.",
  },
  {
    title: "You own everything",
    text: "Code, repositories and infrastructure stay in your accounts.",
  },
];

const communication = [
  {
    title: "One accountable lead",
    text: "The CEO is your single point of contact from the first call to hand-over. No hand-offs between account managers.",
  },
  {
    title: "Weekly review",
    text: "A regular review of working software, open questions and the plan for the next cycle.",
  },
  {
    title: "Decisions on record",
    text: "Scope changes and key technical decisions are written down, so everyone has the same picture.",
  },
  {
    title: "Early warnings",
    text: "Risks, delays and trade-offs are raised as soon as they are known, with options attached.",
  },
];

const models = [
  {
    title: "Fixed-scope project",
    text: "Best when the goal is clear. A written scope, agreed milestones and a defined end point.",
    points: [
      "Written proposal before work starts",
      "Milestone-based delivery",
      "Full hand-over at the end",
    ],
  },
  {
    title: "Ongoing retainer",
    text: "Best for products that keep evolving. Reserved engineering time for features, fixes and improvements.",
    points: [
      "Continuity with the original builder",
      "Priorities reviewed regularly",
      "Flexible as needs change",
    ],
  },
  {
    title: "Advisory & review",
    text: "Best when you already have a team. Architecture guidance, code review and technical decision support.",
    points: [
      "Review of an existing codebase",
      "Practical improvement plan",
      "Direct access to the CEO",
    ],
  },
];

const faqs = [
  {
    q: "How long does an engagement take?",
    a: "It depends on scope and complexity. The written proposal states a clear timeline and milestones before you commit.",
  },
  {
    q: "What happens if requirements change?",
    a: "Changes are discussed openly, estimated in writing and agreed before they are built, so there are no surprises.",
  },
  {
    q: "Do I need a technical background?",
    a: "No. Everything is explained in plain language, and decisions are presented with clear options and trade-offs.",
  },
  {
    q: "Can we start with a small first step?",
    a: "Yes. A short discovery or architecture review is a practical way to begin before committing to a larger build.",
  },
];

const cardGlow =
  "group relative overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-[#60A5FA]/60 hover:shadow-[0_24px_55px_-16px_rgba(96,165,250,0.5)]";

const iconGlow =
  "transition-all duration-300 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-terracotta group-hover:text-white group-hover:shadow-[0_0_30px_2px_rgba(96,165,250,0.75)]";

function TopLine() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-linear-to-r from-transparent via-[#60A5FA] to-[#2DD4BF] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
    />
  );
}

function Icon({ children, size = 26 }: { children: ReactNode; size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

function Check() {
  return (
    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sage/20 text-sage">
      <svg
        aria-hidden="true"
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
  );
}

export default function ProcessPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-pine bg-linear-to-b from-midnight via-[#0A1530] to-midnight py-24 lg:py-36">
        <div className="bg-grid-dark pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute -left-24 top-0 h-96 w-96 rounded-full bg-terracotta/30 blur-[140px]" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-sage/30 blur-[140px]" />
        <div className="container-grid relative">
          <HeroVisual variant="process" />
          <div className="xl:max-w-[640px]">
            <SectionHeading
              as="h1"
              tone="dark"
              eyebrow="Process"
              title="A clear path from first call to launch."
              description="Five stages, each with defined outputs. You always know what happens next and who is accountable for it."
            />
          </div>
        </div>
      </section>

      {/* Roadmap strip */}
      <nav
        aria-label="Process stages"
        className="border-b border-taupe bg-white py-8"
      >
        <ol className="container-grid grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step) => (
            <li key={step.code}>
              <a
                href={`#stage-${step.code}`}
                className={`${cardGlow} flex h-full items-center gap-4 rounded-2xl border border-taupe bg-white p-4`}
              >
                <TopLine />
                <span
                  className={`${iconGlow} flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-limestone text-terracotta`}
                >
                  <Icon size={22}>{step.icon}</Icon>
                </span>
                <span>
                  <span className="block font-mono text-[11px] text-muted">
                    {step.code}
                  </span>
                  <span className="block text-sm font-semibold leading-snug text-charcoal">
                    {step.title}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {/* Stages */}
      <section className="relative overflow-hidden border-b border-taupe bg-alabaster py-16 lg:py-24">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-50" />

        <div className="container-grid relative">
          <ol>
            {steps.map((step, index) => (
              <li
                key={step.code}
                id={`stage-${step.code}`}
                className="scroll-mt-28"
              >
                <Reveal delay={index * 0.04}>
                  <article
                    className={`${cardGlow} grid rounded-3xl border border-taupe bg-white shadow-[0_8px_30px_-12px_rgba(8,16,31,0.12)] lg:grid-cols-12`}
                  >
                    <TopLine />
                    <div className="p-7 md:p-10 lg:col-span-8">
                      <div className="flex items-center justify-between gap-4">
                        <span
                          className={`${iconGlow} flex h-14 w-14 items-center justify-center rounded-2xl bg-limestone text-terracotta`}
                        >
                          <Icon>{step.icon}</Icon>
                        </span>
                        <span
                          aria-hidden="true"
                          className="bg-linear-to-r from-[#60A5FA] to-[#2DD4BF] bg-clip-text font-mono text-5xl font-semibold text-transparent md:text-6xl"
                        >
                          {step.code}
                        </span>
                      </div>

                      <h2 className="mt-6 text-2xl font-semibold text-charcoal md:text-3xl">
                        {step.title}
                      </h2>
                      <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
                        {step.description}
                      </p>

                      <div className="mt-8 grid gap-4 sm:grid-cols-2">
                        <div className="rounded-2xl border border-taupe bg-limestone p-5">
                          <p className="font-mono text-[11px] uppercase tracking-widest text-terracotta">
                            Our role
                          </p>
                          <p className="mt-3 text-sm leading-relaxed text-charcoal">
                            {step.ourRole}
                          </p>
                        </div>
                        <div className="rounded-2xl border border-taupe bg-limestone p-5">
                          <p className="font-mono text-[11px] uppercase tracking-widest text-sage">
                            Your role
                          </p>
                          <p className="mt-3 text-sm leading-relaxed text-charcoal">
                            {step.yourRole}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="relative overflow-hidden bg-midnight p-7 md:p-10 lg:col-span-4">
                      <div className="bg-grid-dark pointer-events-none absolute inset-0" />
                      <div className="relative">
                        <p className="font-mono text-[11px] uppercase tracking-widest text-cream/60">
                          You receive
                        </p>
                        <ul className="mt-6 space-y-4">
                          {step.outputs.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-3 border-b border-white/10 pb-4 text-sm leading-relaxed text-cream/90 last:border-b-0 last:pb-0"
                            >
                              <Check />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </article>
                </Reveal>

                {index < steps.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="mx-auto h-10 w-px bg-linear-to-b from-[#60A5FA] to-[#2DD4BF]"
                  />
                )}
              </li>
            ))}
          </ol>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {principles.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.06} className="h-full">
                <div
                  className={`${cardGlow} h-full rounded-2xl border border-taupe bg-white p-7`}
                >
                  <TopLine />
                  <p className="text-lg font-semibold text-charcoal">
                    {item.title}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {item.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Communication */}
      <section className="border-b border-taupe bg-white py-16 lg:py-24">
        <div className="container-grid">
          <Reveal className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-terracotta">
              Communication
            </p>
            <h2 className="mt-4 text-3xl font-semibold text-charcoal md:text-4xl">
              How we keep you informed.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Good delivery depends on clear, regular communication. This is
              what you can expect throughout.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {communication.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05} className="h-full">
                <div
                  className={`${cardGlow} h-full rounded-2xl border border-taupe bg-white p-7 shadow-[0_8px_30px_-12px_rgba(8,16,31,0.12)]`}
                >
                  <TopLine />
                  <div className="h-1 w-10 rounded-full bg-linear-to-r from-[#60A5FA] to-[#2DD4BF] transition-all duration-300 group-hover:w-20" />
                  <h3 className="mt-5 text-lg font-semibold text-charcoal">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {item.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement models */}
      <section className="relative overflow-hidden border-b border-pine bg-linear-to-b from-midnight via-[#0A1530] to-midnight py-16 lg:py-24">
        <div className="bg-grid-dark pointer-events-none absolute inset-0" />
        <div className="container-grid relative">
          <SectionHeading
            tone="dark"
            eyebrow="Engagement models"
            title="Choose the way of working that fits."
            description="Every model keeps the same standards: written scope, regular reviews and full ownership on your side."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {models.map((model, index) => (
              <Reveal key={model.title} delay={index * 0.06} className="h-full">
                <div
                  className={`${cardGlow} h-full rounded-3xl border border-white/10 bg-white/5 p-8`}
                >
                  <TopLine />
                  <h3 className="text-xl font-semibold text-cream">
                    {model.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-cream/70">
                    {model.text}
                  </p>
                  <ul className="mt-6 space-y-3 border-t border-white/10 pt-6">
                    {model.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-sm leading-relaxed text-cream/90"
                      >
                        <Check />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-b border-taupe bg-alabaster py-16 lg:py-24">
        <div className="container-grid grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-terracotta">
              FAQ
            </p>
            <h2 className="mt-4 text-3xl font-semibold text-charcoal md:text-4xl">
              Questions about the process.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Short answers to what clients usually ask before starting.
            </p>
          </Reveal>
          <div className="space-y-4 lg:col-span-8">
            {faqs.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-2xl border border-taupe bg-white p-6 transition-all duration-300 hover:border-[#60A5FA]/60 hover:shadow-[0_24px_55px_-16px_rgba(96,165,250,0.5)]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-charcoal">
                  {faq.q}
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-limestone text-xl text-terracotta transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-linear-to-b from-midnight via-[#0A1530] to-midnight py-20">
        <div className="bg-grid-dark pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-terracotta/30 blur-[140px]" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-sage/30 blur-[140px]" />

        <div className="container-grid relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <Reveal className="max-w-xl">
            <h2 className="text-3xl font-semibold text-cream md:text-4xl">
              Ready for the{" "}
              <span className="bg-linear-to-r from-[#60A5FA] to-[#2DD4BF] bg-clip-text text-transparent">
                first step?
              </span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-cream/70">
              Share a short brief and receive a personal response from the CEO
              within 24 hours.
            </p>
          </Reveal>
          <Reveal>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-terracotta px-8 py-4 text-sm font-medium text-white shadow-[0_12px_40px_-8px_rgba(37,99,235,0.8)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-terracotta-dark hover:shadow-[0_0_60px_-4px_rgba(96,165,250,1)] active:scale-[0.97]"
            >
              Discuss your project
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                &rarr;
              </span>
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}