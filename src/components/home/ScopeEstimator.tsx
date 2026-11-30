"use client";

import Link from "next/link";
import { useState } from "react";
import Reveal from "@/components/Reveal";

const PROJECT_TYPES = [
  { label: "Web Platform", weeks: 8 },
  { label: "API & Integrations", weeks: 5 },
  { label: "Data & Automation", weeks: 6 },
  { label: "AI-Enabled Workflow", weeks: 7 },
];

const COMPLEXITY = [
  { label: "Focused", note: "One core workflow", factor: 1 },
  { label: "Standard", note: "Several workflows and roles", factor: 1.5 },
  { label: "Complex", note: "Multiple systems and strict controls", factor: 2.2 },
];

const EXTRAS = [
  { label: "Payments", weeks: 2 },
  { label: "Admin dashboard", weeks: 2 },
  { label: "Third-party integrations", weeks: 2 },
  { label: "Compliance and audit logging", weeks: 3 },
];

const GAUGE_MAX_WEEKS = 34;

function optionClass(active: boolean) {
  return `group relative flex items-start justify-between gap-3 rounded-xl border px-4 py-3.5 text-left text-sm transition-all duration-300 ${
    active
      ? "border-[#60A5FA] bg-linear-to-br from-[#2563EB] to-[#1D4ED8] text-white shadow-[0_14px_34px_-12px_rgba(37,99,235,0.75)]"
      : "border-taupe bg-white text-charcoal hover:-translate-y-0.5 hover:border-[#60A5FA] hover:shadow-[0_14px_34px_-14px_rgba(96,165,250,0.7)]"
  }`;
}

function CheckBadge({ active }: { active: boolean }) {
  return (
    <span
      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
        active
          ? "border-white/60 bg-white/20 text-white"
          : "border-taupe text-transparent group-hover:border-[#60A5FA]"
      }`}
    >
      <svg
        width="12"
        height="12"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M5 12.5l4.5 4.5L19 7.5" />
      </svg>
    </span>
  );
}

function GroupTitle({ step, title }: { step: string; title: string }) {
  return (
    <legend className="mb-4 flex items-center gap-3">
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-midnight font-mono text-[11px] text-[#60A5FA]">
        {step}
      </span>
      <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
        {title}
      </span>
      <span className="h-px flex-1 bg-taupe" />
    </legend>
  );
}

export default function ScopeEstimator() {
  const [type, setType] = useState(0);
  const [level, setLevel] = useState(1);
  const [extras, setExtras] = useState<string[]>([]);

  const extraWeeks = EXTRAS.filter((e) => extras.includes(e.label)).reduce(
    (sum, e) => sum + e.weeks,
    0
  );
  const base = PROJECT_TYPES[type].weeks * COMPLEXITY[level].factor + extraWeeks;
  const low = Math.round(base * 0.9);
  const high = Math.round(base * 1.2);

  const lowPct = Math.min(100, (low / GAUGE_MAX_WEEKS) * 100);
  const highPct = Math.min(100, (high / GAUGE_MAX_WEEKS) * 100);

  function toggleExtra(label: string) {
    setExtras((current) =>
      current.includes(label)
        ? current.filter((item) => item !== label)
        : [...current, label]
    );
  }

  return (
    <section className="relative overflow-hidden border-b border-taupe bg-limestone py-20 md:py-28">
      <style>{`
        @keyframes estNumIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .est-num { animation: estNumIn 0.45s ease both; }
        @media (prefers-reduced-motion: reduce) {
          .est-num { animation: none; }
        }
      `}</style>

      <div className="bg-grid pointer-events-none absolute inset-0 opacity-50" />
      <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-[#60A5FA]/15 blur-[140px]" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-[#2DD4BF]/10 blur-[140px]" />

      <div className="container-grid relative">
        <div className="col-span-full">
          <p className="eyebrow">Scope Estimator</p>
          <h2 className="mt-4 max-w-2xl font-serif text-4xl text-charcoal md:text-5xl">
            Get an early view of your timeline
          </h2>
          <p className="mt-4 max-w-xl text-muted">
            Select the options closest to your project. The result is a planning
            guide, not a quote.
          </p>

          <Reveal>
            <div className="mt-12 grid overflow-hidden rounded-3xl border border-taupe bg-white/70 shadow-[0_30px_70px_-30px_rgba(8,16,31,0.35)] lg:grid-cols-5">
              {/* Left: options */}
              <div className="space-y-9 p-6 md:p-10 lg:col-span-3">
                <fieldset>
                  <GroupTitle step="01" title="Project type" />
                  <div className="grid gap-3 sm:grid-cols-2">
                    {PROJECT_TYPES.map((item, i) => (
                      <button
                        key={item.label}
                        type="button"
                        aria-pressed={type === i}
                        onClick={() => setType(i)}
                        className={optionClass(type === i)}
                      >
                        <span className="font-medium">{item.label}</span>
                        <CheckBadge active={type === i} />
                      </button>
                    ))}
                  </div>
                </fieldset>

                <fieldset>
                  <GroupTitle step="02" title="Complexity" />
                  <div className="grid gap-3 sm:grid-cols-3">
                    {COMPLEXITY.map((item, i) => (
                      <button
                        key={item.label}
                        type="button"
                        aria-pressed={level === i}
                        onClick={() => setLevel(i)}
                        className={optionClass(level === i)}
                      >
                        <span>
                          <span className="block font-semibold">
                            {item.label}
                          </span>
                          <span className="mt-1 block text-xs leading-snug opacity-75">
                            {item.note}
                          </span>
                        </span>
                        <CheckBadge active={level === i} />
                      </button>
                    ))}
                  </div>
                </fieldset>

                <fieldset>
                  <GroupTitle step="03" title="Additional needs" />
                  <div className="grid gap-3 sm:grid-cols-2">
                    {EXTRAS.map((item) => {
                      const active = extras.includes(item.label);
                      return (
                        <button
                          key={item.label}
                          type="button"
                          aria-pressed={active}
                          onClick={() => toggleExtra(item.label)}
                          className={optionClass(active)}
                        >
                          <span className="font-medium">{item.label}</span>
                          <CheckBadge active={active} />
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              </div>

              {/* Right: result */}
              <div className="relative flex flex-col justify-between overflow-hidden border-t border-pine bg-linear-to-br from-midnight to-[#0A1530] p-6 text-cream md:p-10 lg:col-span-2 lg:border-l lg:border-t-0">
                <div className="bg-grid-dark pointer-events-none absolute inset-0" />
                <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#60A5FA]/25 blur-[100px]" />
                <div className="pointer-events-none absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-[#2DD4BF]/15 blur-[100px]" />

                <div className="relative" aria-live="polite">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cream/60">
                    Indicative timeline
                  </p>
                  <p
                    key={`${low}-${high}`}
                    className="est-num mt-5 bg-linear-to-r from-[#93C5FD] to-[#5EEAD4] bg-clip-text font-serif text-6xl leading-none text-transparent md:text-7xl"
                  >
                    {low}–{high}
                  </p>
                  <p className="mt-2 font-mono text-xs uppercase tracking-widest text-cream/60">
                    weeks
                  </p>

                  {/* Gauge */}
                  <div className="mt-6 h-2 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="relative h-full rounded-full bg-linear-to-r from-[#2563EB] to-[#2DD4BF] transition-all duration-700 ease-out"
                      style={{ width: `${highPct}%` }}
                    >
                      <div
                        className="absolute inset-y-0 left-0 rounded-full bg-white/25"
                        style={{
                          width: `${highPct > 0 ? (lowPct / highPct) * 100 : 0}%`,
                        }}
                      />
                    </div>
                  </div>

                  {/* Summary */}
                  <ul className="mt-7 space-y-3 text-sm">
                    <li className="flex items-center justify-between gap-4 border-b border-white/10 pb-3">
                      <span className="text-cream/60">Project</span>
                      <span className="font-medium text-white">
                        {PROJECT_TYPES[type].label}
                      </span>
                    </li>
                    <li className="flex items-center justify-between gap-4 border-b border-white/10 pb-3">
                      <span className="text-cream/60">Complexity</span>
                      <span className="font-medium text-white">
                        {COMPLEXITY[level].label}
                      </span>
                    </li>
                    <li className="flex items-center justify-between gap-4 border-b border-white/10 pb-3">
                      <span className="text-cream/60">Additional needs</span>
                      <span className="font-medium text-white">
                        {extras.length === 0
                          ? "None selected"
                          : `${extras.length} selected`}
                      </span>
                    </li>
                  </ul>

                  <p className="mt-6 text-sm leading-relaxed text-cream/70">
                    Final scope and timeline are confirmed after a discovery
                    conversation.
                  </p>
                </div>

                <Link
                  href="/contact"
                  className="group relative mt-10 inline-flex items-center justify-center gap-2 rounded-full bg-terracotta px-6 py-4 text-center text-sm font-semibold text-white shadow-[0_0_40px_-8px_rgba(37,99,235,0.8)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-terracotta-dark hover:shadow-[0_0_60px_-4px_rgba(96,165,250,1)]"
                >
                  Discuss your project
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    &rarr;
                  </span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}