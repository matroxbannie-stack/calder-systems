"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

type Industry = {
  name: string;
  focus: string;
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

const industries: Industry[] = [
  {
    name: "Fintech & Payments",
    focus: "Ledgers, payment orchestration, reconciliation",
    detail:
      "Money systems need exact records. We build ledgers, payment flows and reconciliation tools where every transaction can be traced.",
    points: [
      "Double-entry style ledgers",
      "Payment provider orchestration",
      "Automated reconciliation and reporting",
    ],
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="6" width="18" height="12" rx="2" />
        <path d="M3 10h18" />
        <path d="M7 15h3" />
      </svg>
    ),
  },
  {
    name: "Healthcare Technology",
    focus: "Secure records, access auditing, patient-facing portals",
    detail:
      "Health data is sensitive. We focus on secure records, strict access control and clear audit trails for every view and change.",
    points: [
      "Role-based access control",
      "Audit logs for record access",
      "Patient-facing portals",
    ],
    icon: (
      <svg {...iconProps}>
        <path d="M12 21s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.6-7 10-7 10z" />
        <path d="M12 9v4M10 11h4" />
      </svg>
    ),
  },
  {
    name: "Logistics & Supply Chain",
    focus: "Fleet telemetry, routing dashboards, event pipelines",
    detail:
      "Logistics runs on live events. We build pipelines and dashboards that turn telemetry and shipment events into clear decisions.",
    points: [
      "Fleet and shipment telemetry",
      "Routing and status dashboards",
      "Reliable event pipelines",
    ],
    icon: (
      <svg {...iconProps}>
        <path d="M3 7h11v9H3z" />
        <path d="M14 10h4l3 3v3h-7z" />
        <circle cx="7" cy="18" r="1.8" />
        <circle cx="17" cy="18" r="1.8" />
      </svg>
    ),
  },
  {
    name: "Legal & Professional Services",
    focus: "Document automation, intake workflows, case tracking",
    detail:
      "Firms lose hours to repeat paperwork. We automate documents, client intake and case tracking, with human review where it counts.",
    points: [
      "Document generation and templates",
      "Client intake workflows",
      "Case and matter tracking",
    ],
    icon: (
      <svg {...iconProps}>
        <path d="M12 4v16M6 20h12" />
        <path d="M5 8h14" />
        <path d="M5 8l-2.5 6a3 3 0 0 0 5 0L5 8zM19 8l-2.5 6a3 3 0 0 0 5 0L19 8z" />
      </svg>
    ),
  },
  {
    name: "Real Estate & Construction",
    focus: "Listing platforms, content management, lead pipelines",
    detail:
      "Property businesses need fast, clear platforms. We build listing sites, content tools and lead pipelines that sales teams can follow.",
    points: [
      "Listing and project platforms",
      "Easy content management",
      "Lead capture and follow-up pipelines",
    ],
    icon: (
      <svg {...iconProps}>
        <path d="M4 20V9l8-5 8 5v11" />
        <path d="M4 20h16" />
        <path d="M10 20v-6h4v6" />
      </svg>
    ),
  },
  {
    name: "SaaS & Internal Tools",
    focus: "Multi-tenant products, admin consoles, workflow engines",
    detail:
      "Software products and internal tools need solid foundations. We build multi-tenant apps, admin consoles and workflow engines.",
    points: [
      "Multi-tenant architecture",
      "Admin consoles and dashboards",
      "Configurable workflow engines",
    ],
    icon: (
      <svg {...iconProps}>
        <path d="M12 3l9 5-9 5-9-5 9-5z" />
        <path d="M3 13l9 5 9-5" />
        <path d="M3 17.5l9 5 9-5" />
      </svg>
    ),
  },
];

function IndustryCard({
  item,
  index,
  onOpen,
}: {
  item: Industry;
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
    <Reveal delay={(index % 3) * 0.07}>
      <motion.button
        ref={ref}
        type="button"
        onClick={onOpen}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        whileTap={{ scale: 0.97 }}
        className="card-glow group relative flex h-full w-full flex-col rounded-2xl border border-white/10 bg-white/5 p-7 text-left shadow-[0_8px_30px_-12px_rgba(0,0,0,0.5)] backdrop-blur transition-[transform,box-shadow,border-color] duration-300 ease-out hover:border-terracotta/50 hover:shadow-[0_20px_50px_-15px_rgba(37,99,235,0.5)]"
      >
        <div className="flex items-start justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br from-terracotta to-terracotta-dark text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.7)] transition-transform duration-300 group-hover:scale-110">
            {item.icon}
          </div>
          <span className="font-mono text-xs text-cream/40">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
        <span className="mt-6 block text-xl font-semibold tracking-tight text-cream">
          {item.name}
        </span>
        <span className="mt-2 block text-sm leading-relaxed text-cream/60">
          {item.focus}
        </span>
        <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-[#60A5FA]">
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

export default function Industries() {
  const [active, setActive] = useState<Industry | null>(null);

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
    <section className="relative overflow-hidden bg-linear-to-b from-midnight via-[#0A1530] to-midnight py-20 text-cream lg:py-28">
      <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-terracotta/30 blur-[140px]" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-sage/20 blur-[140px]" />

      <div className="container-grid relative">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <SectionHeading
              tone="dark"
              eyebrow="Industries"
              title="Built for sectors where mistakes are expensive."
              description="Regulated, data-heavy and operationally critical environments where precision matters more than speed alone."
            />
          </div>
          <Reveal>
            <Link
              href="/industries"
              className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-cream backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-terracotta/60 hover:bg-white/10"
            >
              View all industries
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                &rarr;
              </span>
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((item, index) => (
            <IndustryCard
              key={item.name}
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
              className="absolute inset-0 bg-midnight/80 backdrop-blur-md"
              onClick={() => setActive(null)}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={active.name}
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
                <p className="eyebrow mt-6 !text-[#60A5FA]">Industry focus</p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-cream">
                  {active.name}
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
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-2 rounded-full bg-terracotta px-5 py-2.5 text-sm font-medium text-white shadow-[0_10px_30px_-8px_rgba(37,99,235,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-terracotta-dark"
                  >
                    Discuss your project
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    >
                      &rarr;
                    </span>
                  </Link>
                  <Link
                    href="/industries"
                    className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-cream transition-colors hover:bg-white/10"
                  >
                    All industries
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