"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Reveal from "@/components/Reveal";
import { siteConfig } from "@/config/site";

const assurances = [
  {
    label: "Personal reply from the CEO",
    text: "Your brief is read by the CEO, not a sales team.",
    icon: (
      <path d="M5 20c0-3.5 3-6 7-6s7 2.5 7 6M12 4a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z" />
    ),
  },
  {
    label: "NDA available on request",
    text: "A mutual NDA can be signed before any detailed discussion.",
    icon: (
      <path d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6zM8.5 12l2.5 2.5L16 9.5" />
    ),
  },
  {
    label: "Written scope before work begins",
    text: "You receive a clear scope and approach before anything starts.",
    icon: <path d="M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5" />,
  },
];

export default function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-midnight via-[#0A1530] to-midnight py-24 text-cream lg:py-32">
      <div className="bg-grid-dark pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -left-24 top-0 h-96 w-96 rounded-full bg-[#2563EB]/30 blur-[140px]" />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-[#2DD4BF]/20 blur-[140px]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-[#60A5FA]/60 to-transparent" />

      <div className="container-grid relative grid gap-14 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-cream/80">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2DD4BF] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2DD4BF]" />
              </span>
              Next Step &nbsp;/&nbsp; Reply within 24 hours
            </span>
          </Reveal>

          <Reveal delay={0.08}>
            <h2 className="mt-8 text-5xl font-semibold leading-[1.05] tracking-tight text-white md:text-6xl lg:text-7xl">
              Tell the CEO{" "}
              <span className="bg-linear-to-r from-[#60A5FA] to-[#2DD4BF] bg-clip-text text-transparent">
                what you are building.
              </span>
            </h2>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-cream/70">
              Share a short brief and receive a personal response within 24
              hours, with a clear view on scope, approach and timeline.
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <motion.div whileTap={{ scale: 0.97 }} className="inline-block">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-terracotta px-9 py-4 text-sm font-semibold text-white shadow-[0_12px_40px_-8px_rgba(37,99,235,0.8)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-terracotta-dark hover:shadow-[0_0_60px_-4px_rgba(96,165,250,1)]"
                >
                  Initiate a Project
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    &rarr;
                  </span>
                </Link>
              </motion.div>
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center rounded-full border border-white/20 bg-white/5 px-6 py-4 font-mono text-xs text-cream/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#60A5FA]/70 hover:text-white hover:shadow-[0_0_40px_-6px_rgba(96,165,250,0.8)]"
              >
                or write to {siteConfig.email}
              </a>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-5">
          <Reveal delay={0.2}>
            <div className="rounded-3xl bg-linear-to-br from-[#60A5FA]/50 via-white/10 to-[#2DD4BF]/40 p-px shadow-[0_30px_70px_-20px_rgba(37,99,235,0.45)]">
              <div className="rounded-3xl bg-[#0A1530]/95 p-8">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cream/50">
                    What to expect
                  </p>
                  <span className="h-px flex-1 bg-white/10 ml-4" />
                </div>

                <ul className="mt-8">
                  {assurances.map((item, index) => (
                    <li
                      key={item.label}
                      className="group relative flex gap-5 pb-8 last:pb-0"
                    >
                      {index < assurances.length - 1 && (
                        <span className="absolute left-[22px] top-12 h-[calc(100%-2.5rem)] w-px bg-linear-to-b from-[#60A5FA]/50 to-transparent" />
                      )}
                      <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-[#60A5FA] transition-all duration-300 group-hover:scale-110 group-hover:border-[#60A5FA]/80 group-hover:text-[#2DD4BF] group-hover:shadow-[0_0_34px_2px_rgba(96,165,250,0.85)]">
                        <svg
                          width="22"
                          height="22"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          {item.icon}
                        </svg>
                      </span>
                      <div>
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs text-[#60A5FA]">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <p className="text-sm font-semibold text-white transition-all duration-300 group-hover:[text-shadow:0_0_18px_rgba(96,165,250,0.8)]">
                            {item.label}
                          </p>
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-cream/60">
                          {item.text}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}