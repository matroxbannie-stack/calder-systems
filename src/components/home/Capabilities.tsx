"use client";

import Link from "next/link";
import type { MouseEvent, ReactNode } from "react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: "h-6 w-6",
  "aria-hidden": true,
} as const;

const capabilities: {
  code: string;
  title: string;
  description: string;
  tags: string[];
  icon: ReactNode;
}[] = [
  {
    code: "01",
    title: "Product Engineering",
    description:
      "Full-stack web platforms designed for correctness, speed and long-term maintainability.",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="4" width="18" height="14" rx="2" />
        <path d="M3 9h18M8 21h8M12 18v3" />
      </svg>
    ),
  },
  {
    code: "02",
    title: "API & Backend Systems",
    description:
      "Typed, well-documented services with clear contracts, validation and observability.",
    tags: ["Node.js", "REST", "Zod"],
    icon: (
      <svg {...iconProps}>
        <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />
      </svg>
    ),
  },
  {
    code: "03",
    title: "Data & Persistence",
    description:
      "Relational schemas, migrations and query performance planned before the first record is written.",
    tags: ["PostgreSQL", "Prisma", "Neon"],
    icon: (
      <svg {...iconProps}>
        <ellipse cx="12" cy="6" rx="8" ry="3" />
        <path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" />
      </svg>
    ),
  },
  {
    code: "04",
    title: "Cloud & Delivery",
    description:
      "Repeatable deployments, environment hygiene and production-grade release workflows.",
    tags: ["Vercel", "AWS", "CI/CD"],
    icon: (
      <svg {...iconProps}>
        <path d="M7 18a4 4 0 010-8 5.5 5.5 0 0110.6 1.2A3.4 3.4 0 0117 18H7z" />
        <path d="M12 12v5M9.5 14.5L12 12l2.5 2.5" />
      </svg>
    ),
  },
  {
    code: "05",
    title: "Applied AI",
    description:
      "Practical language-model workflows for document processing and internal automation, with human review built in.",
    tags: ["LLM APIs", "Pipelines", "Evaluation"],
    icon: (
      <svg {...iconProps}>
        <rect x="6" y="6" width="12" height="12" rx="2" />
        <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
        <path d="M10 12h4" />
      </svg>
    ),
  },
  {
    code: "06",
    title: "Security & Compliance",
    description:
      "Access control, audit trails and data-handling practices matched to your regulatory context.",
    tags: ["Auth", "Audit logs", "Encryption"],
    icon: (
      <svg {...iconProps}>
        <path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6l8-3z" />
        <path d="M9 12l2.2 2.2L15.5 10" />
      </svg>
    ),
  },
];

function trackMouse(event: MouseEvent<HTMLElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
}

export default function Capabilities() {
  return (
    <section className="relative overflow-hidden border-b border-taupe bg-alabaster py-20 lg:py-28">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-40" />

      <div className="container-grid relative">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Capabilities"
            title="A focused engineering practice, not a generalist agency."
            description="Six disciplines, each led and reviewed directly by the CEO."
          />
          <Reveal>
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 rounded-full border border-taupe bg-white px-5 py-2.5 text-sm font-semibold text-terracotta shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-terracotta/50 hover:shadow-md"
            >
              Explore all capabilities
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                &rarr;
              </span>
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((item, index) => (
            <Reveal key={item.code} delay={(index % 3) * 0.06}>
              <article
                onMouseMove={trackMouse}
                className="card-glow group h-full rounded-2xl border border-taupe bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-terracotta/40 hover:shadow-[0_24px_50px_-24px_rgba(37,99,235,0.45)]"
              >
                <div className="relative">
                  <div className="flex items-start justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-limestone text-terracotta transition-all duration-300 group-hover:scale-110 group-hover:bg-terracotta group-hover:text-white group-hover:shadow-[0_10px_24px_-8px_rgba(37,99,235,0.8)]">
                      {item.icon}
                    </span>
                    <span className="font-mono text-xs text-sage">
                      {item.code}
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-semibold text-charcoal">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-taupe bg-alabaster px-3 py-1 font-mono text-[11px] text-muted transition-colors duration-300 group-hover:border-terracotta/30 group-hover:text-terracotta"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}