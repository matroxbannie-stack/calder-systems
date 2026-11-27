"use client";

import { motion, useReducedMotion } from "framer-motion";

type Props = {
  name: string;
  title: string;
  intro: string;
  focusAreas: string[];
};

const EASE = [0.22, 1, 0.36, 1] as const;

export default function FounderCard({ name, title, intro, focusAreas }: Props) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease: EASE }}
      className="relative h-full overflow-hidden rounded-2xl p-px shadow-[0_24px_60px_-16px_rgba(8,16,31,0.55)]"
    >
      <motion.div
        aria-hidden="true"
        className="absolute -inset-full"
        style={{
          background:
            "conic-gradient(from 0deg, transparent 0deg, #2563EB 90deg, transparent 180deg, #2DD4BF 270deg, transparent 360deg)",
        }}
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
      />

      <div className="relative h-full overflow-hidden rounded-[15px] bg-linear-to-br from-midnight to-[#0A1530] p-8 text-cream sm:p-10">
        <div className="bg-grid-dark pointer-events-none absolute inset-0" />

        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-terracotta/30 blur-[100px]"
          animate={reduce ? undefined : { opacity: [0.35, 0.7, 0.35], scale: [1, 1.15, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-sage/25 blur-[100px]"
          animate={reduce ? undefined : { opacity: [0.2, 0.5, 0.2], scale: [1.1, 1, 1.1] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="relative">
          <div className="flex items-center justify-between">
            <motion.div
              aria-hidden="true"
              animate={reduce ? undefined : { y: [0, -6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="flex h-24 w-24 items-center justify-center rounded-2xl border border-white/15 bg-white/5 font-mono text-3xl font-semibold tracking-widest text-white shadow-[0_12px_40px_-8px_rgba(37,99,235,0.6)] backdrop-blur"
            >
              CHA
            </motion.div>

            <div className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2DD4BF] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2DD4BF]" />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-cream/80">
                Taking new projects
              </span>
            </div>
          </div>

          <motion.h3
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
            className="mt-8 text-3xl font-semibold leading-tight text-white sm:text-4xl"
          >
            {name}
          </motion.h3>

          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.35, ease: EASE }}
            className="mt-4 h-px w-40 origin-left bg-linear-to-r from-[#60A5FA] to-[#2DD4BF]"
          />

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-4 bg-linear-to-r from-[#60A5FA] to-[#2DD4BF] bg-clip-text font-mono text-xs uppercase tracking-[0.2em] text-transparent"
          >
            {title}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.5, ease: EASE }}
            className="mt-6 text-sm leading-relaxed text-cream/75"
          >
            {intro}
          </motion.p>

          <div className="mt-8 border-t border-white/10 pt-6">
            <p className="font-mono text-[11px] uppercase tracking-widest text-cream/50">
              Focus areas
            </p>
            <motion.div
              className="mt-4 flex flex-wrap gap-2"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.08, delayChildren: 0.6 } },
              }}
            >
              {focusAreas.map((area) => (
                <motion.span
                  key={area}
                  variants={{
                    hidden: { opacity: 0, y: 10, scale: 0.95 },
                    show: { opacity: 1, y: 0, scale: 1 },
                  }}
                  transition={{ duration: 0.45, ease: EASE }}
                  whileHover={reduce ? undefined : { y: -2 }}
                  className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-cream/85"
                >
                  {area}
                </motion.span>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}