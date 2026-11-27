"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

type Model = {
  code: string;
  name: string;
  duration: string;
  bestFor: string;
  points: string[];
  detail: string;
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

const models: Model[] = [
  {
    code: "A",
    name: "Fixed-Scope Sprint",
    duration: "2 to 6 weeks",
    bestFor: "A clearly defined deliverable with a firm outcome.",
    points: [
      "Scope and acceptance criteria agreed up front",
      "Weekly working builds and written updates",
      "Clean hand-over with documentation",
    ],
    detail:
      "Best when you know exactly what you need. We agree the scope and acceptance criteria in writing, then deliver it in a short, focused sprint.",
    icon: (
      <svg {...iconProps}>
        <path d="M13 3L5 14h6l-1 7 8-11h-6l1-7z" />
      </svg>
    ),
  },
  {
    code: "B",
    name: "Milestone Engagement",
    duration: "2 to 6 months",
    bestFor: "A larger platform delivered in reviewed stages.",
    points: [
      "Work split into verifiable milestones",
      "Architecture decisions recorded as they are made",
      "Scope adjusted openly between milestones",
    ],
    detail:
      "Best for larger platforms. The work is split into milestones you can review and approve, and scope can be adjusted openly between them.",
    icon: (
      <svg {...iconProps}>
        <path d="M5 21V4" />
        <path d="M5 4h11l-2 4 2 4H5" />
      </svg>
    ),
  },
  {
    code: "C",
    name: "Retained Engineering",
    duration: "Ongoing, monthly",
    bestFor: "Teams that need steady senior engineering capacity.",
    points: [
      "Reserved monthly capacity with the CEO",
      "Roadmap, maintenance and incident support",
      "Review of existing code and infrastructure",
    ],
    detail:
      "Best for teams that need steady senior capacity. You reserve monthly time with the CEO for roadmap work, maintenance and support.",
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
  },
];

function ModelCard({
  model,
  index,
  onOpen,
}: {
  model: Model;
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
    <Reveal delay={index * 0.08} className="h-full">
      <motion.button
        ref={ref}
        type="button"
        onClick={onOpen}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        whileTap={{ scale: 0.97 }}
        className="card-glow group relative flex h-full w-full flex-col rounded-2xl border border-taupe bg-white/80 p-8 text-left shadow-[0_8px_30px_-12px_rgba(8,16,31,0.15)] backdrop-blur transition-[transform,box-shadow] duration-300 ease-out hover:shadow-[0_20px_50px_-15px_rgba(37,99,235,0.35)]"
      >
        <div className="flex items-start justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br from-terracotta to-terracotta-dark text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.6)] transition-transform duration-300 group-hover:scale-110">
            {model.icon}
          </div>
          <div className="text-right">
            <p className="font-mono text-xs text-sage">MODEL {model.code}</p>
            <p className="mt-1 font-mono text-xs text-muted">
              {model.duration}
            </p>
          </div>
        </div>

        <span className="mt-6 block text-2xl font-semibold tracking-tight text-charcoal">
          {model.name}
        </span>
        <span className="mt-3 block text-sm leading-relaxed text-muted">
          {model.bestFor}
        </span>

        <ul className="mt-6 flex-1 space-y-3 border-t border-taupe pt-6">
          {model.points.map((point) => (
            <li
              key={point}
              className="flex items-start gap-3 text-sm leading-relaxed text-charcoal"
            >
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sage/15 text-sage">
                <svg {...iconProps} width={12} height={12} strokeWidth={2.4}>
                  <path d="M5 12l4 4 10-10" />
                </svg>
              </span>
              {point}
            </li>
          ))}
        </ul>

        <span className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-terracotta">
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

export default function EngagementModels() {
  const [active, setActive] = useState<Model | null>(null);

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
        <div className="max-w-2xl">
          <SectionHeading
            eyebrow="Engagement Models"
            title="Three ways to work together, each with clear boundaries."
            description="The right model depends on how well-defined the work is and how long it needs to run."
          />
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {models.map((model, index) => (
            <ModelCard
              key={model.code}
              model={model}
              index={index}
              onOpen={() => setActive(model)}
            />
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-10 text-sm text-muted">
            Not sure which fits?{" "}
            <Link
              href="/contact"
              className="font-medium text-terracotta transition-colors hover:text-terracotta-dark"
            >
              Describe your project
            </Link>{" "}
            and the CEO will recommend one.
          </p>
        </Reveal>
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
              aria-label={active.name}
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
                <p className="eyebrow mt-6">
                  Model {active.code} &middot; {active.duration}
                </p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-charcoal">
                  {active.name}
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
                    Discuss this model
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