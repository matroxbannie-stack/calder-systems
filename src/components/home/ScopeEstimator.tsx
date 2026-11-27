"use client";

import Link from "next/link";
import { useState } from "react";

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

function optionClass(active: boolean) {
  return `border px-4 py-3 text-left text-sm transition-colors ${
    active
      ? "border-terracotta bg-terracotta text-cream"
      : "border-taupe text-charcoal hover:border-terracotta"
  }`;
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

  function toggleExtra(label: string) {
    setExtras((current) =>
      current.includes(label)
        ? current.filter((item) => item !== label)
        : [...current, label]
    );
  }

  return (
    <section className="border-b border-taupe bg-limestone py-20 md:py-28">
      <div className="container-grid">
        <div className="col-span-full">
          <p className="eyebrow">Scope Estimator</p>
          <h2 className="mt-4 max-w-2xl font-serif text-4xl text-midnight md:text-5xl">
            Get an early view of your timeline
          </h2>
          <p className="mt-4 max-w-xl text-muted">
            Select the options closest to your project. The result is a planning
            guide, not a quote.
          </p>

          <div className="mt-12 grid border border-taupe lg:grid-cols-3">
            <div className="space-y-8 p-6 md:p-10 lg:col-span-2">
              <fieldset>
                <legend className="eyebrow mb-3">Project type</legend>
                <div className="grid gap-3 sm:grid-cols-2">
                  {PROJECT_TYPES.map((item, i) => (
                    <button
                      key={item.label}
                      type="button"
                      aria-pressed={type === i}
                      onClick={() => setType(i)}
                      className={optionClass(type === i)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend className="eyebrow mb-3">Complexity</legend>
                <div className="grid gap-3 sm:grid-cols-3">
                  {COMPLEXITY.map((item, i) => (
                    <button
                      key={item.label}
                      type="button"
                      aria-pressed={level === i}
                      onClick={() => setLevel(i)}
                      className={optionClass(level === i)}
                    >
                      <span className="block font-semibold">{item.label}</span>
                      <span className="mt-1 block text-xs opacity-80">
                        {item.note}
                      </span>
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend className="eyebrow mb-3">Additional needs</legend>
                <div className="grid gap-3 sm:grid-cols-2">
                  {EXTRAS.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      aria-pressed={extras.includes(item.label)}
                      onClick={() => toggleExtra(item.label)}
                      className={optionClass(extras.includes(item.label))}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </fieldset>
            </div>

            <div className="flex flex-col justify-between border-t border-taupe bg-midnight p-6 text-cream md:p-10 lg:border-l lg:border-t-0">
              <div aria-live="polite">
                <p className="font-mono text-xs uppercase tracking-widest">
                  Indicative timeline
                </p>
                <p className="mt-4 font-serif text-5xl">
                  {low}–{high}
                </p>
                <p className="mt-1 text-sm">weeks</p>
                <p className="mt-6 text-sm leading-relaxed opacity-80">
                  Final scope and timeline are confirmed after a discovery
                  conversation.
                </p>
              </div>
              <Link
                href="/contact"
                className="mt-10 bg-terracotta px-6 py-4 text-center text-sm font-semibold text-cream hover:bg-terracotta-dark"
              >
                Discuss your project
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}