"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

type Outcome = {
  code: string;
  title: string;
  description: string;
  detail: string;
  points: string[];
  icon: React.ReactNode;
};

const iconProps = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const outcomes: Outcome[] = [
  {
    code: "01",
    title: "Launch a new product",
    description:
      "Turn a defined idea into a production web platform with a clean architecture and a clear release path.",
    detail:
      "We take a defined idea and ship it as a production-ready platform, with the architecture and release process documented from day one.",
    points: [
      "Scoped MVP with a clear release path",
      "Clean, typed architecture you can extend",
      "Weekly working builds to review",
    ],
    icon: (
      <svg {...iconProps}>
        <path d="M12 3c3.5 2 5.5 5.5 5.5 9.5L12 18l-5.5-5.5C6.5 8.5 8.5 5 12 3z" />
        <circle cx="12" cy="10" r="1.6" />
        <path d="M8 18l-2 3M16 18l2 3" />
      </svg>
    ),
  },
  {
    code: "02",
    title: "Replace fragile systems",
    description:
      "Move spreadsheets, legacy tools and brittle scripts onto a maintainable, documented foundation.",
    detail:
      "Spreadsheets and one-off scripts break quietly. We migrate them to a maintainable system with documentation and a safe cut-over plan.",
    points: [
      "Map what the current system really does",
      "Migrate data with verification",
      "Documented, maintainable replacement",
    ],
    icon: (
      <svg {...iconProps}>
        <path d="M4 12a8 8 0 0 1 14-5.3L20 9" />
        <path d="M20 4v5h-5" />
        <path d="M20 12a8 8 0 0 1-14 5.3L4 15" />
        <path d="M4 20v-5h5" />
      </svg>
    ),
  },
  {
    code: "03",
    title: "Connect your tools",
    description:
      "Integrate payments, CRMs, messaging and internal services behind well-typed APIs.",
    detail:
      "Your tools should talk to each other. We connect payments, CRMs and messaging through well-typed APIs with proper error handling.",
    points: [
      "Payments, CRM and messaging integrations",
      "Typed, validated API layer",
      "Clear error handling and retries",
    ],
    icon: (
      <svg {...iconProps}>
        <path d="M9 7H7a4 4 0 0 0 0 8h2" />
        <path d="M15 7h2a4 4 0 0 1 0 8h-2" />
        <path d="M8 11h8" />
      </svg>
    ),
  },
  {
    code: "04",
    title: "Automate manual work",
    description:
      "Remove repetitive document and data handling with workflows and applied AI, with human review built in.",
    detail:
      "Repetitive document and data work can be automated with workflows and applied AI, always with a human review step where it matters.",
    points: [
      "Workflow automation for repeat tasks",
      "Applied AI with human review built in",
      "Measurable time saved per week",
    ],
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="12" r="3" />
        <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
      </svg>
    ),
  },
  {
    code: "05",
    title: "Make your data trustworthy",
    description:
      "Design schemas, audit trails and reporting so decisions rest on records you can verify.",
    detail:
      "Good decisions need records you can verify. We design schemas, audit trails and reporting so your data can be trusted.",
    points: [
      "Well-designed database schemas",
      "Audit trails for key changes",
      "Reporting built on verified records",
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
    code: "06",
    title: "Harden what already exists",
    description:
      "Review access control, data handling and delivery practices, then close the gaps in priority order.",
    detail:
      "We review access control, data handling and delivery practices, then close the gaps in priority order so the biggest risks go first.",
    points: [
      "Access control and data handling review",
      "Prioritised list of gaps",
      "Fixes delivered in risk order",
    ],
    icon: (
      <svg {...iconProps}>
        <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
];

function OutcomeCard({
  item,
  index,
  onOpen,
}: {
  item: Outcome;
  index: number;
  onOpen: () => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);

  function handleMove(e: React.MouseEvent<HTMLButtonElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
    const rx = (0.5 - y / rect.height) * 6;
    const ry = (x / rect.width - 0.5) * 6;
    el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
  }

  function handleLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.transform =
      "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)";
  }

  return (
    <Reveal delay={index * 0.06}>
      <motion.button
        ref={ref}
        type="button"
        onClick={onOpen}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        whileTap={{ scale: 0.97 }}
        className="card-glow group relative flex h-full w-full flex-col rounded-2xl border border-taupe bg-white/80 p-6 text-left shadow-[0_8px_30px_-12px_rgba(8,16,31,0.15)] backdrop-blur transition-[transform,box-shadow] duration-300 ease-out hover:shadow-[0_20px_50px_-15px_rgba(37,99,235,0.35)]"
      >
        <div className="flex items-start justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br from-terracotta to-terracotta-dark text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.6)] transition-transform duration-300 group-hover:scale-110">
            {item.icon}
          </div>
          <span className="font-mono text-xs text-sage">{item.code}</span>
        </div>
        <span className="mt-5 block text-xl font-semibold tracking-tight text-charcoal">
          {item.title}
        </span>
        <span className="mt-2 block text-sm leading-relaxed text-muted">
          {item.description}
        </span>
        <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-terracotta">
          Quick view
          <span
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:translate-x-1"
          >
            &rarr;
          </span>
        </span>
      </motion.button>
    </Reveal>
  );
}

export default function Outcomes() {
  const [active, setActive] = useState<Outcome | null>(null);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [active]);

  return (
    <section className="relative overflow-hidden border-b border-taupe bg-limestone py-20 lg:py-28">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-50" />
      <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-terracotta/15 blur-[140px]" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-sage/15 blur-[140px]" />

      <div className="container-grid relative">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <SectionHeading
              eyebrow="Outcomes"
              title="Start from the problem, not the platform."
              description="Six things clients most often come to us to fix or build. If yours is not listed, describe it and we will tell you honestly whether we are the right fit."
            />
          </div>
          <Reveal>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-3 text-sm font-medium text-white shadow-[0_10px_30px_-8px_rgba(37,99,235,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-terracotta-dark"
            >
              Discuss your project
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                &rarr;
              </span>
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {outcomes.map((item, index) => (
            <OutcomeCard
              key={item.code}
              item={item}
              index={index}
              onOpen={() => setActive(item)}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            key="overlay"
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="absolute inset-0 bg-midnight/70 backdrop-blur-md"
              onClick={() => setActive(null)}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={active.title}
              className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-taupe bg-alabaster p-8 shadow-[0_30px_80px_-20px_rgba(8,16,31,0.6)]"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-terracotta/25 blur-[90px]" />
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="Close"
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-taupe bg-white text-charcoal transition-colors hover:bg-limestone"
              >
                <svg {...iconProps} width={18} height={18}>
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>

              <div className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-linear-to-br from-terracotta to-terracotta-dark text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.6)]">
                  {active.icon}
                </div>
                <p className="eyebrow mt-6">Outcome {active.code}</p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-charcoal">
                  {active.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-muted">
                  {active.detail}
                </p>
                <ul className="mt-5 space-y-2">
                  {active.points.map((p) => (
                    <li
                      key={p}
                      className="flex items-start gap-3 text-sm text-charcoal"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sage/15 text-sage">
                        <svg {...iconProps} width={12} height={12} strokeWidth={2.4}>
                          <path d="M5 12l4 4 10-10" />
                        </svg>
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-2 rounded-full bg-terracotta px-5 py-2.5 text-sm font-medium text-white shadow-[0_10px_30px_-8px_rgba(37,99,235,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-terracotta-dark"
                  >
                    Discuss this project
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    >
                      &rarr;
                    </span>
                  </Link>
                  <Link
                    href="/services"
                    className="inline-flex items-center rounded-full border border-taupe bg-white px-5 py-2.5 text-sm font-medium text-charcoal transition-colors hover:bg-limestone"
                  >
                    See services
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}