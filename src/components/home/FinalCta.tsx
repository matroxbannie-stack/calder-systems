"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Reveal from "@/components/Reveal";
import { siteConfig } from "@/config/site";

const assurances = [
  {
    label: "Personal reply from the CEO",
    icon: (
      <path d="M5 20c0-3.5 3-6 7-6s7 2.5 7 6M12 4a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z" />
    ),
  },
  {
    label: "NDA available on request",
    icon: (
      <path d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6zM8.5 12l2.5 2.5L16 9.5" />
    ),
  },
  {
    label: "Written scope before work begins",
    icon: <path d="M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5" />,
  },
];

export default function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-midnight via-[#0A1530] to-midnight py-20 text-cream lg:py-28">
      <div className="bg-grid-dark pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -left-24 top-0 h-96 w-96 rounded-full bg-terracotta/30 blur-[140px]" />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-sage/30 blur-[140px]" />

      <div className="container-grid relative grid gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="eyebrow !text-cream/50">Next Step</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-4 text-4xl font-semibold leading-[1.1] text-cream md:text-6xl">
              Tell the CEO{" "}
              <span className="bg-linear-to-r from-[#60A5FA] to-[#2DD4BF] bg-clip-text text-transparent">
                what you are building.
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-cream/70">
              Share a short brief and receive a personal response within 24
              hours, with a clear view on scope, approach and timeline.
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <motion.div whileTap={{ scale: 0.97 }} className="inline-block">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-terracotta px-8 py-4 text-sm font-medium text-white shadow-[0_12px_40px_-8px_rgba(37,99,235,0.8)] transition-all hover:-translate-y-0.5 hover:bg-terracotta-dark"
                >
                  Initiate a Project
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    &rarr;
                  </span>
                </Link>
              </motion.div>
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-mono text-xs text-cream/60 transition-colors hover:text-cream"
              >
                or write to {siteConfig.email}
              </a>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-5">
          <Reveal delay={0.2}>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-7 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)] backdrop-blur-xl">
              <p className="font-mono text-xs uppercase tracking-widest text-cream/50">
                What to expect
              </p>
              <ul className="mt-6 space-y-5">
                {assurances.map((item) => (
                  <li key={item.label} className="flex items-center gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#60A5FA]">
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
                    <span className="text-sm text-cream/85">{item.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}