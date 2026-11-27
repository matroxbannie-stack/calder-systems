"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

type Step = {
  code: string;
  title: string;
  description: string;
  output: string;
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

const steps: Step[] = [
  {
    code: "01",
    title: "Discover",
    description:
      "We study the business, the workflow and the constraint before proposing anything.",
    output: "Written problem statement and scope",
    detail:
      "Before any proposal, we learn how your business actually works: the people, the workflow and the real constraint behind the request.",
    points: [
      "Working sessions with the decision maker",
      "Current workflow and pain points mapped",
      "Written problem statement and scope",
    ],
    icon: (
      <svg {...iconProps}>
        <circle cx="11" cy="11" r="6.5" />
        <path d="M16 16l5 5" />
      </svg>
    ),
  },
  {
    code: "02",
    title: "Design",
    description:
      "Architecture, data model and delivery plan are agreed in writing before code starts.",
    output: "Architecture and milestone plan",
    detail:
      "Architecture, data model and delivery plan are agreed in writing first, so there are no surprises once building starts.",
    points: [
      "System architecture and data model",
      "Milestones with clear acceptance points",
      "Written agreement before code starts",
    ],
    icon: (
      <svg {...iconProps}>
        <path d="M4 20l4-1 11-11-3-3L5 16l-1 4z" />
        <path d="M14 7l3 3" />
      </svg>
    ),
  },
  {
    code: "03",
    title: "Build",
    description:
      "Typed, reviewed, tested code shipped in small increments you can see and use.",
    output: "Working releases every cycle",
    detail:
      "We ship typed, reviewed and tested code in small increments, so you see real progress and can steer early.",
    points: [
      "Weekly working builds to review",
      "Typed, tested and reviewed code",
      "Feedback built into every cycle",
    ],
    icon: (
      <svg {...iconProps}>
        <path d="M8 8l-5 4 5 4" />
        <path d="M16 8l5 4-5 4" />
        <path d="M14 5l-4 14" />
      </svg>
    ),
  },
  {
    code: "04",
    title: "Deploy",
    description:
      "Production release with environment hygiene, monitoring and a documented handover.",
    output: "Live system and documentation",
    detail:
      "We take the system live with clean environments, monitoring and a documented handover, so your team can run it with confidence.",
    points: [
      "Production release with safe configuration",
      "Monitoring and basic alerts",
      "Documented handover",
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
    code: "05",
    title: "Improve",
    description:
      "Measure real usage, fix what matters and extend the system as the business grows.",
    output: "Prioritised improvement backlog",
    detail:
      "After launch we look at real usage, fix what matters most and extend the system as your business grows.",
    points: [
      "Review of real usage and issues",
      "Prioritised improvement backlog",
      "Planned extensions as you grow",
    ],
    icon: (
      <svg {...iconProps}>
        <path d="M3 17l6-6 4 4 8-8" />
        <path d="M15 7h6v6" />
      </svg>
    ),
  },
];

function StepCard({
  step,
  index,
  onOpen,
}: {
  step: Step;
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
    <Reveal delay={index * 0.07} className="h-full">
      <motion.button
        ref={ref}
        type="button"
        onClick={onOpen}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        whileTap={{ scale: 0.97 }}
        className="card-glow group relative flex h-full w-full flex-col rounded-2xl border border-white/10 bg-white/5 p-6 text-left shadow-[0_8px_30px_-12px_rgba(0,0,0,0.5)] backdrop-blur transition-[transform,box-shadow,border-color] duration-300 ease-out hover:border-terracotta/50 hover:shadow-[0_20px_50px_-15px_rgba(37,99,235,0.5)]"
      >
        <div className="flex items-start justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br from-terracotta to-terracotta-dark text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.7)] transition-transform duration-300 group-hover:scale-110">
            {step.icon}
          </div>
          <span className="text-gradient bg-linear-to-r from-[#60A5FA] to-[#2DD4BF] bg-clip-text font-mono text-2xl font-semibold text-transparent">
            {step.code}
          </span>
        </div>
        <span className="mt-6 block text-xl font-semibold tracking-tight text-cream">
          {step.title}
        </span>
        <span className="mt-2 block flex-1 text-sm leading-relaxed text-cream/70">
          {step.description}
        </span>
        <span className="mt-6 block border-t border-white/10 pt-4">
          <span className="block font-mono text-[10px] uppercase tracking-widest text-cream/50">
            You receive
          </span>
          <span className="mt-1 block text-sm text-cream">{step.output}</span>
        </span>
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-[#60A5FA]">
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

export default function Process() {
  const [active, setActive] = useState<Step | null>(null);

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
    <section className="relative overflow-hidden border-b border-pine bg-linear-to-b from-[#0A1530] via-midnight to-[#0A1530] py-20 lg:py-28">
      <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-terracotta/30 blur-[140px]" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-sage/20 blur-[140px]" />

      <div className="container-grid relative">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <SectionHeading
              eyebrow="Process"
              tone="dark"
              title="From business challenge to working system."
              description="The same five stages apply to a small tool and a full platform. Only the time each one takes changes."
            />
          </div>
          <Reveal>
            <Link
              href="/process"
              className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-cream backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-terracotta/60 hover:bg-white/10"
            >
              See the full process
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                &rarr;
              </span>
            </Link>
          </Reveal>
        </div>

        <div className="relative mt-14">
          <div className="pointer-events-none absolute left-[10%] right-[10%] top-[34px] hidden h-px bg-linear-to-r from-transparent via-terracotta/60 to-transparent lg:block" />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
            {steps.map((step, index) => (
              <StepCard
                key={step.code}
                step={step}
                index={index}
                onOpen={() => setActive(step)}
              />
            ))}
          </div>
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
              className="absolute inset-0 bg-midnight/80 backdrop-blur-md"
              onClick={() => setActive(null)}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={active.title}
              className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-pine p-8 text-cream shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-terracotta/40 blur-[90px]" />
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="Close"
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-cream transition-colors hover:bg-white/15"
              >
                <svg {...iconProps} width={18} height={18}>
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>

              <div className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-linear-to-br from-terracotta to-terracotta-dark text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.7)]">
                  {active.icon}
                </div>
                <p className="eyebrow mt-6 !text-[#60A5FA]">
                  Stage {active.code}
                </p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-cream">
                  {active.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-cream/70">
                  {active.detail}
                </p>
                <ul className="mt-5 space-y-2">
                  {active.points.map((p) => (
                    <li
                      key={p}
                      className="flex items-start gap-3 text-sm text-cream"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sage/20 text-sage">
                        <svg {...iconProps} width={12} height={12} strokeWidth={2.4}>
                          <path d="M5 12l4 4 10-10" />
                        </svg>
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-4">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-cream/50">
                    You receive
                  </p>
                  <p className="mt-1 text-sm text-cream">{active.output}</p>
                </div>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-2 rounded-full bg-terracotta px-5 py-2.5 text-sm font-medium text-white shadow-[0_10px_30px_-8px_rgba(37,99,235,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-terracotta-dark"
                  >
                    Start a conversation
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    >
                      &rarr;
                    </span>
                  </Link>
                  <Link
                    href="/process"
                    className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-cream transition-colors hover:bg-white/10"
                  >
                    Full process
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