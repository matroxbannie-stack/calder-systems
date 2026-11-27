"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

const EASE = [0.22, 1, 0.36, 1] as const;

type Reason = {
  code: string;
  title: string;
  description: string;
  points: string[];
  icon: ReactNode;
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

const reasons: Reason[] = [
  {
    code: "01",
    title: "Founder-led delivery",
    description:
      "The CEO scopes, designs and reviews every engagement personally. You deal with the person accountable for the result.",
    points: [
      "One accountable point of contact from first call to handover",
      "Scope and design decisions made by the founder, not passed down",
      "Direct communication with no account-manager layers",
    ],
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="8" r="3.5" />
        <path d="M5 20c0-3.5 3-6 7-6s7 2.5 7 6" />
      </svg>
    ),
  },
  {
    code: "02",
    title: "Business-first thinking",
    description:
      "Technology choices are justified by the problem they solve, not by what is fashionable.",
    points: [
      "We start from your goals, users and constraints",
      "Every tool in the stack has a written reason",
      "Simple solutions are preferred over impressive ones",
    ],
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="12" cy="12" r="0.8" fill="currentColor" />
      </svg>
    ),
  },
  {
    code: "03",
    title: "Written scope, no surprises",
    description:
      "Deliverables, milestones and assumptions are agreed in writing before work begins.",
    points: [
      "Clear deliverables and milestones in a shared document",
      "Assumptions and exclusions stated up front",
      "Changes discussed and agreed before they are built",
    ],
    icon: (
      <svg {...iconProps}>
        <path d="M7 3h7l4 4v14H7z" />
        <path d="M14 3v4h4" />
        <path d="M10 12h5M10 16h5" />
      </svg>
    ),
  },
  {
    code: "04",
    title: "Production-grade by default",
    description:
      "Typed code, validated inputs, sensible logging and documented handover on every project.",
    points: [
      "TypeScript and schema validation on inputs",
      "Logging and error handling that make issues traceable",
      "Documented handover so your team can take over",
    ],
    icon: (
      <svg {...iconProps}>
        <path d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6z" />
        <path d="M8.5 12l2.5 2.5L16 9.5" />
      </svg>
    ),
  },
  {
    code: "05",
    title: "Flexible engagement",
    description:
      "Fixed-scope projects, ongoing retainers or focused advisory, whichever fits the stage you are at.",
    points: [
      "Fixed-scope projects with defined outcomes",
      "Monthly retainers for continuous improvement",
      "Focused advisory for technical decisions",
    ],
    icon: (
      <svg {...iconProps}>
        <path d="M4 7h10M18 7h2M4 17h2M10 17h10" />
        <circle cx="16" cy="7" r="2" />
        <circle cx="8" cy="17" r="2" />
      </svg>
    ),
  },
  {
    code: "06",
    title: "Support after launch",
    description:
      "Launch is the start, not the end. We stay available to improve and extend what we built.",
    points: [
      "Fixes and improvements after go-live",
      "Room to extend the product as your needs grow",
      "The same team that built it keeps supporting it",
    ],
    icon: (
      <svg {...iconProps}>
        <path d="M5 13a7 7 0 0 1 14 0" />
        <rect x="3.5" y="13" width="4" height="6" rx="1.5" />
        <rect x="16.5" y="13" width="4" height="6" rx="1.5" />
        <path d="M18.5 19c0 1.5-1.5 2.5-4 2.5" />
      </svg>
    ),
  },
];

function ReasonCard({
  reason,
  index,
  onOpen,
}: {
  reason: Reason;
  index: number;
  onOpen: (reason: Reason) => void;
}) {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const springX = useSpring(rx, { stiffness: 220, damping: 20 });
  const springY = useSpring(ry, { stiffness: 220, damping: 20 });

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--mx", `${x}px`);
    e.currentTarget.style.setProperty("--my", `${y}px`);
    ry.set((x / rect.width - 0.5) * 10);
    rx.set(-(y / rect.height - 0.5) * 10);
  };

  const handleLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <Reveal delay={(index % 3) * 0.06}>
      <div className="perspective h-full">
        <motion.article
          style={{
            rotateX: springX,
            rotateY: springY,
            transformStyle: "preserve-3d",
          }}
          whileHover={{ y: -6 }}
          transition={{ duration: 0.3, ease: EASE }}
          onMouseMove={handleMove}
          onMouseLeave={handleLeave}
          className="card-glow group relative flex h-full flex-col overflow-hidden rounded-2xl border border-taupe bg-white p-7 shadow-[0_8px_30px_-12px_rgba(8,16,31,0.12)] transition-shadow duration-300 hover:shadow-[0_24px_50px_-16px_rgba(37,99,235,0.28)]"
        >
          <div className="flex items-start justify-between">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-limestone text-terracotta transition-colors duration-300 group-hover:bg-terracotta group-hover:text-white">
              {reason.icon}
            </span>
            <span className="font-mono text-xs text-sage">{reason.code}</span>
          </div>

          <h3 className="mt-6 text-xl font-semibold text-charcoal">
            {reason.title}
          </h3>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
            {reason.description}
          </p>

          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={() => onOpen(reason)}
            className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-taupe px-4 py-2 text-sm font-medium text-charcoal transition-colors hover:border-terracotta hover:text-terracotta"
          >
            Quick view
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              &rarr;
            </span>
          </motion.button>
        </motion.article>
      </div>
    </Reveal>
  );
}

export default function WhyCalder() {
  const [active, setActive] = useState<Reason | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!active) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [active]);

  return (
    <section className="relative overflow-hidden border-b border-taupe bg-limestone py-20 lg:py-28">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-terracotta/15 blur-[140px]" />
      <div className="pointer-events-none absolute -bottom-24 left-0 h-80 w-80 rounded-full bg-sage/15 blur-[140px]" />

      <div className="container-grid relative">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Why Calder Systems"
            title="Senior attention on every engagement."
            description="A small, founder-led firm by design. That is what keeps decisions fast, communication direct and quality consistent."
          />
          <Reveal>
            <Link
              href="/about"
              className="group inline-flex items-center gap-2 rounded-full border border-taupe bg-white/70 px-5 py-2.5 text-sm font-medium text-charcoal backdrop-blur transition-all hover:-translate-y-0.5 hover:border-terracotta hover:text-terracotta"
            >
              About the firm
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                &rarr;
              </span>
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, index) => (
            <ReasonCard
              key={reason.code}
              reason={reason}
              index={index}
              onOpen={setActive}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            key="why-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-midnight/60 p-4 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={active.title}
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.96 }}
              transition={{ duration: 0.35, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-taupe bg-white p-8 shadow-[0_40px_80px_-20px_rgba(8,16,31,0.45)]"
            >
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-terracotta/15 blur-[80px]" />

              <button
                ref={closeRef}
                type="button"
                aria-label="Close"
                onClick={() => setActive(null)}
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-taupe text-muted transition-colors hover:border-terracotta hover:text-terracotta"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>

              <div className="relative">
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-terracotta text-white">
                    {active.icon}
                  </span>
                  <span className="font-mono text-xs text-sage">
                    {active.code}
                  </span>
                </div>

                <h3 className="mt-5 text-2xl font-semibold text-charcoal">
                  {active.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {active.description}
                </p>

                <ul className="mt-6 space-y-3">
                  {active.points.map((point) => (
                    <li
                      key={point}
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
                      {point}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/contact"
                  onClick={() => setActive(null)}
                  className="group mt-8 inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-3 text-sm font-medium text-white shadow-[0_10px_30px_-8px_rgba(37,99,235,0.6)] transition-all hover:-translate-y-0.5 hover:bg-terracotta-dark"
                >
                  Start a conversation
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    &rarr;
                  </span>
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}