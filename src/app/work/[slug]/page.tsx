import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { metricSchema } from "@/lib/validations/case-study";
import Reveal from "@/components/Reveal";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ slug: string }>;
};

async function getCaseStudy(slug: string) {
  try {
    return await db.caseStudy.findUnique({ where: { slug } });
  } catch {
    return null;
  }
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = await getCaseStudy(slug);
  if (!study) return { title: "Case study not found" };
  return {
    title: study.title,
    description: study.summary,
  };
}

function ArchitectureDiagram({ stack }: { stack: string[] }) {
  const layers = [
    { label: "Client", y: 20 },
    { label: "Application & API", y: 110 },
    { label: "Data & Services", y: 200 },
  ];
  const chips = stack.slice(0, 6);
  const perRow = 3;

  return (
    <svg
      viewBox="0 0 640 290"
      role="img"
      aria-label="Layered architecture overview"
      className="h-auto w-full"
    >
      <defs>
        <linearGradient id="arch-line" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#2DD4BF" />
        </linearGradient>
      </defs>

      {layers.map((layer, i) => (
        <g key={layer.label}>
          <rect
            x="10"
            y={layer.y}
            width="620"
            height="70"
            rx="14"
            fill="rgba(255,255,255,0.05)"
            stroke="rgba(255,255,255,0.14)"
          />
          <text
            x="28"
            y={layer.y + 28}
            fill="#9FB3D9"
            fontSize="11"
            fontFamily="monospace"
            letterSpacing="2"
          >
            {`0${i + 1} ${layer.label.toUpperCase()}`}
          </text>
          {i < layers.length - 1 && (
            <g>
              <path
                d={`M320 ${layer.y + 70} V${layer.y + 90}`}
                stroke="url(#arch-line)"
                strokeWidth="2"
                strokeDasharray="4 4"
              />
              <path
                d={`M314 ${layer.y + 84} L320 ${layer.y + 92} L326 ${layer.y + 84}`}
                fill="none"
                stroke="#2DD4BF"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          )}
        </g>
      ))}

      {chips.map((item, i) => {
        const row = Math.floor(i / perRow);
        const col = i % perRow;
        const x = 150 + col * 150;
        const y = row === 0 ? 40 : 220;
        const width = 130;
        return (
          <g key={`${item}-${i}`}>
            <rect
              x={x}
              y={y}
              width={width}
              height="26"
              rx="13"
              fill="rgba(37,99,235,0.25)"
              stroke="rgba(96,165,250,0.5)"
            />
            <text
              x={x + width / 2}
              y={y + 17}
              textAnchor="middle"
              fill="#E6ECF8"
              fontSize="11"
              fontFamily="monospace"
            >
              {item.length > 16 ? `${item.slice(0, 15)}…` : item}
            </text>
          </g>
        );
      })}

      <rect
        x="150"
        y="130"
        width="340"
        height="26"
        rx="13"
        fill="rgba(45,212,191,0.18)"
        stroke="rgba(45,212,191,0.5)"
      />
      <text
        x="320"
        y="147"
        textAnchor="middle"
        fill="#E6ECF8"
        fontSize="11"
        fontFamily="monospace"
      >
        Validated contracts · Logging · Access control
      </text>
    </svg>
  );
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const study = await getCaseStudy(slug);

  if (!study) notFound();

  const metricsParsed = metricSchema.array().safeParse(study.metrics);
  const metrics = metricsParsed.success ? metricsParsed.data : [];
  const deliverables = Array.isArray(study.deliverables)
    ? (study.deliverables as string[])
    : [];
  const techStack = Array.isArray(study.techStack)
    ? (study.techStack as string[])
    : [];

  const facts = [
    { label: "Sector", value: study.clientSector },
    { label: "Timeline", value: study.timeline },
    { label: "Role", value: study.role },
    { label: "Category", value: study.category },
  ];

  return (
    <>
      <section className="relative overflow-hidden border-b border-pine bg-linear-to-b from-midnight via-[#0A1530] to-midnight py-20 lg:py-28">
        <div className="bg-grid-dark pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute -left-24 top-0 h-96 w-96 rounded-full bg-terracotta/30 blur-[140px]" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-sage/30 blur-[140px]" />
        <div className="container-grid relative">
          <Reveal>
            <Link
              href="/work"
              className="group inline-flex items-center gap-2 font-mono text-xs text-cream/60 transition-colors hover:text-white"
            >
              <span className="transition-transform duration-300 group-hover:-translate-x-1">
                &larr;
              </span>
              All work
            </Link>
          </Reveal>
          <Reveal delay={0.06}>
            <p className="mt-6 font-mono text-xs uppercase tracking-widest text-cream/50">
              {study.category}
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <h1 className="mt-4 max-w-4xl text-4xl font-semibold leading-[1.1] text-cream md:text-6xl">
              {study.title}
            </h1>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-cream/70">
              {study.summary}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden border-b border-taupe bg-alabaster py-16 lg:py-24">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-50" />
        <div className="pointer-events-none absolute -left-24 top-20 h-80 w-80 rounded-full bg-terracotta/15 blur-[140px]" />
        <div className="pointer-events-none absolute -right-24 bottom-20 h-80 w-80 rounded-full bg-sage/15 blur-[140px]" />

        <div className="container-grid relative space-y-10">
          <Reveal>
            <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-2xl border border-taupe bg-white p-5 shadow-[0_8px_30px_-12px_rgba(8,16,31,0.12)]"
                >
                  <dt className="font-mono text-[11px] uppercase tracking-widest text-muted">
                    {fact.label}
                  </dt>
                  <dd className="mt-2 text-sm font-semibold text-charcoal">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          {metrics.length > 0 && (
            <Reveal>
              <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl border border-taupe bg-limestone p-6"
                  >
                    <dd className="text-3xl font-semibold text-terracotta">
                      {metric.value}
                    </dd>
                    <dt className="mt-2 text-sm text-muted">{metric.label}</dt>
                  </div>
                ))}
              </dl>
            </Reveal>
          )}

          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal>
              <article className="h-full rounded-2xl border border-taupe bg-white p-8 shadow-[0_8px_30px_-12px_rgba(8,16,31,0.12)]">
                <p className="font-mono text-xs text-sage">01</p>
                <h2 className="mt-3 text-2xl font-semibold text-charcoal">
                  The challenge
                </h2>
                <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-muted">
                  {study.challenge}
                </p>
              </article>
            </Reveal>
            <Reveal delay={0.08}>
              <article className="h-full rounded-2xl border border-taupe bg-white p-8 shadow-[0_8px_30px_-12px_rgba(8,16,31,0.12)]">
                <p className="font-mono text-xs text-sage">02</p>
                <h2 className="mt-3 text-2xl font-semibold text-charcoal">
                  The architecture
                </h2>
                <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-muted">
                  {study.architecture}
                </p>
              </article>
            </Reveal>
          </div>

          <Reveal>
            <div className="relative overflow-hidden rounded-2xl border border-pine bg-linear-to-b from-midnight via-[#0A1530] to-midnight p-6 shadow-[0_30px_60px_-20px_rgba(8,16,31,0.5)] md:p-10">
              <div className="bg-grid-dark pointer-events-none absolute inset-0" />
              <div className="relative">
                <p className="font-mono text-xs uppercase tracking-widest text-cream/50">
                  Architecture overview
                </p>
                <div className="mt-6">
                  <ArchitectureDiagram stack={techStack} />
                </div>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal>
              <article className="h-full rounded-2xl border border-taupe bg-white p-8 shadow-[0_8px_30px_-12px_rgba(8,16,31,0.12)]">
                <h2 className="text-xl font-semibold text-charcoal">
                  Deliverables
                </h2>
                <ul className="mt-5 space-y-3">
                  {deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-charcoal"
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
              </article>
            </Reveal>
            <Reveal delay={0.08}>
              <article className="h-full rounded-2xl border border-taupe bg-white p-8 shadow-[0_8px_30px_-12px_rgba(8,16,31,0.12)]">
                <h2 className="text-xl font-semibold text-charcoal">
                  Technology
                </h2>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {techStack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-taupe bg-limestone px-3 py-1 font-mono text-[11px] text-charcoal"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-linear-to-b from-midnight via-[#0A1530] to-midnight py-20">
        <div className="bg-grid-dark pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-terracotta/30 blur-[140px]" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-sage/30 blur-[140px]" />

        <div className="container-grid relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <Reveal className="max-w-xl">
            <h2 className="text-3xl font-semibold text-cream md:text-4xl">
              Need something{" "}
              <span className="bg-linear-to-r from-[#60A5FA] to-[#2DD4BF] bg-clip-text text-transparent">
                similar?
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