"use client";

import { useRef } from "react";
import Reveal from "@/components/Reveal";
import { siteConfig } from "@/config/site";

type Point = {
  label: string;
  value: string;
  note: string;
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

const points: Point[] = [
  {
    label: "Leadership",
    value: "Direct CEO ownership",
    note: "One accountable leader, no hand-offs",
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="8" r="3.5" />
        <path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6" />
      </svg>
    ),
  },
  {
    label: "Communication",
    value: "Async-first",
    note: "Overlapping sprint hours across regions",
    icon: (
      <svg {...iconProps}>
        <path d="M4 5h16v11H9l-5 4V5z" />
        <path d="M8 9h8M8 12h5" />
      </svg>
    ),
  },
  {
    label: "Delivery",
    value: "Weekly working builds",
    note: "Reviewable progress, every week",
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
    label: "Coverage",
    value: "Four regions",
    note: siteConfig.coverage,
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18" />
        <path d="M12 3c2.8 3 2.8 15 0 18M12 3c-2.8 3-2.8 15 0 18" />
      </svg>
    ),
  },
];

function TiltCard({ point, index }: { point: Point; index: number }) {
  const ref = useRef<HTMLDivElement>(null);

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
    const rx = (0.5 - y / rect.height) * 8;
    const ry = (x / rect.width - 0.5) * 8;
    el.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
  }

  function handleLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0)";
  }

  return (
    <Reveal delay={index * 0.08}>
      <div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className="card-glow group relative h-full rounded-2xl border border-taupe bg-white/80 p-6 shadow-[0_8px_30px_-12px_rgba(8,16,31,0.15)] backdrop-blur transition-[transform,box-shadow] duration-300 ease-out hover:shadow-[0_20px_50px_-15px_rgba(37,99,235,0.35)]"
        style={{ transformStyle: "preserve-3d" }}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br from-terracotta to-terracotta-dark text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.6)] transition-transform duration-300 group-hover:scale-110">
          {point.icon}
        </div>
        <p className="eyebrow mt-5">{point.label}</p>
        <p className="mt-2 text-xl font-semibold tracking-tight text-charcoal">
          {point.value}
        </p>
        <p className="mt-2 text-base leading-relaxed text-muted">{point.note}</p>
      </div>
    </Reveal>
  );
}

export default function CredibilityStrip() {
  return (
    <section className="relative overflow-hidden border-b border-taupe bg-alabaster">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -left-24 top-0 h-64 w-64 rounded-full bg-terracotta/15 blur-[140px]" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-64 w-64 rounded-full bg-sage/15 blur-[140px]" />

      <div className="container-grid relative py-14">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {points.map((point, index) => (
            <TiltCard key={point.label} point={point} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}