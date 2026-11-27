"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

type Metric = {
  label: string;
  value: string;
};

type WorkCardProps = {
  slug: string;
  category: string;
  title: string;
  clientSector: string;
  summary: string;
  metrics: Metric[];
};

export default function WorkCard({
  slug,
  category,
  title,
  clientSector,
  summary,
  metrics,
}: WorkCardProps) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const springX = useSpring(rx, { stiffness: 220, damping: 20 });
  const springY = useSpring(ry, { stiffness: 220, damping: 20 });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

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
    <>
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
          <div className="flex items-start justify-between gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-limestone text-terracotta transition-colors duration-300 group-hover:bg-terracotta group-hover:text-white">
              <svg
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="4" width="18" height="12" rx="2" />
                <path d="M8 20h8M12 16v4" />
                <path d="M7 12l3-3 2.5 2.5L17 8" />
              </svg>
            </span>
            <span className="rounded-full border border-taupe bg-alabaster px-3 py-1 font-mono text-[11px] text-sage">
              {category}
            </span>
          </div>

          <p className="mt-6 font-mono text-xs uppercase tracking-widest text-muted">
            {clientSector}
          </p>
          <h3 className="mt-2 text-xl font-semibold leading-snug text-charcoal">
            {title}
          </h3>
          <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-muted">
            {summary}
          </p>

          {metrics.length > 0 && (
            <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-taupe pt-5">
              {metrics.map((metric) => (
                <div key={metric.label}>
                  <dt className="text-xs text-muted">{metric.label}</dt>
                  <dd className="mt-1 text-lg font-semibold text-terracotta">
                    {metric.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          <div className="mt-6 flex items-center justify-between gap-3">
            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={() => setOpen(true)}
              className="inline-flex items-center gap-2 rounded-full border border-taupe px-4 py-2 text-sm font-medium text-charcoal transition-colors hover:border-terracotta hover:text-terracotta"
            >
              Quick view
            </motion.button>
            <Link
              href={`/work/${slug}`}
              className="inline-flex items-center gap-2 text-sm font-medium text-terracotta transition-colors hover:text-terracotta-dark"
            >
              Case study
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                &rarr;
              </span>
            </Link>
          </div>
        </motion.article>
      </div>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                key="work-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, ease: EASE }}
                onClick={() => setOpen(false)}
                className="fixed inset-0 z-[100] flex items-center justify-center bg-midnight/60 p-4 backdrop-blur-md"
              >
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-label={title}
                  initial={{ opacity: 0, y: 24, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 24, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-taupe bg-white p-8 shadow-[0_40px_80px_-20px_rgba(8,16,31,0.45)]"
                >
                  <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-terracotta/15 blur-[80px]" />

                  <button
                    ref={closeRef}
                    type="button"
                    aria-label="Close"
                    onClick={() => setOpen(false)}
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
                    <span className="rounded-full border border-taupe bg-alabaster px-3 py-1 font-mono text-[11px] text-sage">
                      {category}
                    </span>
                    <p className="mt-5 font-mono text-xs uppercase tracking-widest text-muted">
                      {clientSector}
                    </p>
                    <h3 className="mt-2 pr-8 text-2xl font-semibold text-charcoal">
                      {title}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-muted">
                      {summary}
                    </p>

                    {metrics.length > 0 && (
                      <dl className="mt-6 grid grid-cols-2 gap-4 rounded-xl bg-limestone p-5">
                        {metrics.map((metric) => (
                          <div key={metric.label}>
                            <dt className="text-xs text-muted">
                              {metric.label}
                            </dt>
                            <dd className="mt-1 text-xl font-semibold text-terracotta">
                              {metric.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    )}

                    <Link
                      href={`/work/${slug}`}
                      onClick={() => setOpen(false)}
                      className="group mt-8 inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-3 text-sm font-medium text-white shadow-[0_10px_30px_-8px_rgba(37,99,235,0.6)] transition-all hover:-translate-y-0.5 hover:bg-terracotta-dark"
                    >
                      Read full case study
                      <span className="transition-transform duration-300 group-hover:translate-x-1">
                        &rarr;
                      </span>
                    </Link>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}