import type { Metadata } from "next";
import Link from "next/link";
import { db } from "@/lib/db";
import {
  CASE_CATEGORIES,
  metricSchema,
} from "@/lib/validations/case-study";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import WorkFilter, { type WorkItem } from "@/components/work/WorkFilter";
import Blueprints from "@/components/work/Blueprints";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Engineering work and concept projects across SaaS, fintech, enterprise systems and applied AI.",
};

export const dynamic = "force-dynamic";

const DELIVERABLES = [
  {
    title: "Written scope",
    text: "Goals, boundaries, milestones and acceptance criteria agreed in writing before development begins.",
  },
  {
    title: "Architecture blueprint",
    text: "Data model, service boundaries, integrations and key technical decisions, with the reasoning recorded.",
  },
  {
    title: "Production-ready code",
    text: "Typed, reviewed and structured code that another engineer can read, run and extend.",
  },
  {
    title: "Security foundations",
    text: "Input validation, access control and careful secret handling considered from the first milestone.",
  },
  {
    title: "Deployment setup",
    text: "Repeatable releases, environment configuration and a clear path from development to production.",
  },
  {
    title: "Handover documentation",
    text: "Setup instructions, system notes and operating guidance so your team is never left guessing.",
  },
];

const STAGES = [
  {
    step: "01",
    title: "Discovery",
    text: "We clarify the business problem, users, constraints and what success should look like.",
  },
  {
    step: "02",
    title: "Design",
    text: "Architecture, interfaces and milestones are defined and approved before the build.",
  },
  {
    step: "03",
    title: "Build",
    text: "Work ships in reviewable increments, so you see progress and can adjust early.",
  },
  {
    step: "04",
    title: "Launch",
    text: "The system is tested, deployed, documented and handed over in an orderly way.",
  },
];

const STANDARDS = [
  {
    title: "Direct CEO review",
    text: "Scope, architecture and delivery are reviewed personally by the CEO.",
  },
  {
    title: "Type safety",
    text: "Strong typing and schema validation catch mistakes before they reach users.",
  },
  {
    title: "Performance",
    text: "Efficient queries, lean pages and sensible caching are part of the design.",
  },
  {
    title: "Accessibility",
    text: "Readable layouts, keyboard support and clear states for every interface.",
  },
];

const FAQS = [
  {
    q: "Who leads my project?",
    a: "The CEO leads every engagement and is your direct point of contact from the first brief to handover.",
  },
  {
    q: "How is the cost decided?",
    a: "Cost depends on scope, complexity and timeline. You receive a written proposal before any work starts.",
  },
  {
    q: "Who owns the source code?",
    a: "Ownership and transfer terms are stated clearly in the written agreement for each engagement.",
  },
  {
    q: "Can you work with an existing system?",
    a: "Yes. An existing codebase can be reviewed first, followed by a practical plan to improve or extend it.",
  },
  {
    q: "Can we discuss confidentiality first?",
    a: "Yes. Confidentiality requirements can be agreed before sensitive project details are shared.",
  },
];

const CARD =
  "h-full rounded-2xl border border-taupe bg-white p-7 shadow-[0_8px_30px_-12px_rgba(8,16,31,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-terracotta";

function Intro({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text: string;
}) {
  return (
    <Reveal className="max-w-2xl">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-terracotta">
        {eyebrow}
      </p>
      <h2 className="mt-4 text-3xl font-semibold text-charcoal md:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-relaxed text-muted">{text}</p>
    </Reveal>
  );
}

async function getCaseStudies(): Promise<WorkItem[]> {
  try {
    const rows = await db.caseStudy.findMany({
      orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
    });

    return rows.map((row) => {
      const parsed = metricSchema.array().safeParse(row.metrics);
      return {
        id: row.id,
        slug: row.slug,
        category: row.category,
        title: row.title,
        clientSector: row.clientSector,
        summary: row.summary,
        metrics: parsed.success ? parsed.data.slice(0, 2) : [],
      };
    });
  } catch {
    return [];
  }
}

export default async function WorkPage() {
  const items = await getCaseStudies();
  const usedCategories = [...CASE_CATEGORIES].filter((category) =>
    items.some((item) => item.category === category)
  );

  return (
    <>
      <section className="relative overflow-hidden border-b border-pine bg-linear-to-b from-midnight via-[#0A1530] to-midnight py-20 lg:py-28">
        <div className="bg-grid-dark pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute -left-24 top-0 h-96 w-96 rounded-full bg-terracotta/30 blur-[140px]" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-sage/30 blur-[140px]" />
        <div className="container-grid relative">
          <SectionHeading
            as="h1"
            tone="dark"
            eyebrow="Work"
            title="Systems designed with care."
            description="Case studies and concept projects across product, platform and automation work, with direct CEO involvement."
          />
        </div>
      </section>

      {items.length > 0 && (
        <section className="relative overflow-hidden border-b border-taupe bg-alabaster py-16 lg:py-24">
          <div className="bg-grid pointer-events-none absolute inset-0 opacity-50" />
          <div className="container-grid relative">
            <WorkFilter items={items} categories={usedCategories} />
          </div>
        </section>
      )}

      <section className="border-b border-taupe bg-white py-16 lg:py-24">
        <div className="container-grid">
          <Intro
            eyebrow="Concept projects"
            title="What we can build for you."
            text="Twelve example systems across four practice areas."
          />
          <div className="mt-8">
            <Blueprints />
          </div>
        </div>
      </section>

      <section className="border-b border-taupe bg-alabaster py-16 lg:py-24">
        <div className="container-grid">
          <Intro
            eyebrow="Deliverables"
            title="What every engagement includes."
            text="Working software is the goal. These are the foundations that keep it dependable after launch."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {DELIVERABLES.map((item) => (
              <Reveal key={item.title} className="h-full">
                <div className={CARD}>
                  <div className="h-1 w-10 rounded-full bg-linear-to-r from-[#2563EB] to-[#2DD4BF]" />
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

      <section className="border-b border-taupe bg-white py-16 lg:py-24">
        <div className="container-grid">
          <Intro
            eyebrow="Delivery"
            title="From brief to launch."
            text="A clear sequence with visible progress and decisions recorded along the way."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {STAGES.map((stage) => (
              <Reveal key={stage.step} className="h-full">
                <div className={CARD}>
                  <p className="font-mono text-3xl font-semibold text-terracotta">
                    {stage.step}
                  </p>
                  <h3 className="mt-5 text-lg font-semibold text-charcoal">
                    {stage.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {stage.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <Link
            href="/process"
            className="mt-10 inline-flex items-center gap-2 text-sm font-medium text-terracotta hover:underline"
          >
            See the full process <span>&rarr;</span>
          </Link>
        </div>
      </section>

      <section className="relative overflow-hidden border-b border-pine bg-linear-to-b from-midnight via-[#0A1530] to-midnight py-16 lg:py-24">
        <div className="bg-grid-dark pointer-events-none absolute inset-0" />
        <div className="container-grid relative">
          <SectionHeading
            tone="dark"
            eyebrow="Standards"
            title="Engineering standards on every build."
            description="Consistent practices that protect quality, whatever the size of the project."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {STANDARDS.map((item) => (
              <Reveal key={item.title} className="h-full">
                <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur">
                  <h3 className="text-lg font-semibold text-cream">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-cream/70">
                    {item.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-taupe bg-alabaster py-16 lg:py-24">
        <div className="container-grid">
          <Intro
            eyebrow="FAQ"
            title="Questions before we begin."
            text="Short answers to what clients usually want to know first."
          />
          <div className="mt-12 max-w-3xl space-y-4">
            {FAQS.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-2xl border border-taupe bg-white p-6"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-charcoal">
                  {faq.q}
                  <span className="text-xl text-terracotta transition-transform group-open:rotate-45">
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

      <section className="relative overflow-hidden bg-linear-to-b from-midnight via-[#0A1530] to-midnight py-20">
        <div className="bg-grid-dark pointer-events-none absolute inset-0" />
        <div className="container-grid relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <Reveal className="max-w-xl">
            <h2 className="text-3xl font-semibold text-cream md:text-4xl">
              Have something similar{" "}
              <span className="bg-linear-to-r from-[#60A5FA] to-[#2DD4BF] bg-clip-text text-transparent">
                in mind?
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
              className="group inline-flex items-center gap-2 rounded-full bg-terracotta px-8 py-4 text-sm font-medium text-white shadow-[0_12px_40px_-8px_rgba(37,99,235,0.8)] transition-all hover:-translate-y-0.5 hover:bg-terracotta-dark active:scale-[0.97]"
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