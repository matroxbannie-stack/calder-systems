"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import WorkCard from "@/components/home/WorkCard";

const EASE = [0.22, 1, 0.36, 1] as const;

type Metric = {
  label: string;
  value: string;
};

export type WorkItem = {
  id: string;
  slug: string;
  category: string;
  title: string;
  clientSector: string;
  summary: string;
  metrics: Metric[];
};

type WorkFilterProps = {
  items: WorkItem[];
  categories: string[];
};

export default function WorkFilter({ items, categories }: WorkFilterProps) {
  const [active, setActive] = useState<string>("All");

  const filters = useMemo(() => ["All", ...categories], [categories]);

  const visible = useMemo(
    () =>
      active === "All"
        ? items
        : items.filter((item) => item.category === active),
    [active, items]
  );

  const countFor = (filter: string) =>
    filter === "All"
      ? items.length
      : items.filter((item) => item.category === filter).length;

  return (
    <div>
      <div
        role="group"
        aria-label="Filter case studies by category"
        className="flex flex-wrap gap-3"
      >
        {filters.map((filter) => {
          const isActive = active === filter;
          return (
            <motion.button
              key={filter}
              type="button"
              whileTap={{ scale: 0.97 }}
              aria-pressed={isActive}
              onClick={() => setActive(filter)}
              className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                isActive
                  ? "border-terracotta bg-terracotta text-white shadow-[0_10px_30px_-8px_rgba(37,99,235,0.6)]"
                  : "border-taupe bg-white/80 text-charcoal backdrop-blur hover:-translate-y-0.5 hover:border-terracotta hover:text-terracotta"
              }`}
            >
              {filter}
              <span
                className={`font-mono text-[11px] ${
                  isActive ? "text-white/80" : "text-sage"
                }`}
              >
                {String(countFor(filter)).padStart(2, "0")}
              </span>
            </motion.button>
          );
        })}
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="h-full"
            >
              <WorkCard
                slug={item.slug}
                category={item.category}
                title={item.title}
                clientSector={item.clientSector}
                summary={item.summary}
                metrics={item.metrics}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {visible.length === 0 && (
        <div className="mt-12 rounded-2xl border border-taupe bg-white/80 p-10 text-center backdrop-blur">
          <p className="text-base font-semibold text-charcoal">
            No case studies in this category yet.
          </p>
          <p className="mt-2 text-sm text-muted">
            Select another category to see more of our work.
          </p>
        </div>
      )}
    </div>
  );
}