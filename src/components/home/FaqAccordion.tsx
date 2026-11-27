"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { siteConfig } from "@/config/site";

const EASE = [0.22, 1, 0.36, 1] as const;

const faqs = [
  {
    question: "Who will actually work on my project?",
    answer: `Every engagement is led directly by the ${siteConfig.ceoTitle}. You communicate with the person who makes the architecture decisions, with no account managers or hand-offs in between.`,
  },
  {
    question: "How quickly will I hear back after sending an inquiry?",
    answer:
      "Every inquiry is read personally and answered within 24 hours. You receive a reference ID immediately after submitting, so you can track the conversation.",
  },
  {
    question: "Can you sign an NDA before I share project details?",
    answer:
      "Yes. The inquiry form has an NDA option. If you tick it, the CEO will send a mutual NDA before any detailed discussion takes place.",
  },
  {
    question: "How do you handle time zones?",
    answer: `Work is async-first, with overlapping sprint hours agreed per client. Current coverage: ${siteConfig.coverage}.`,
  },
  {
    question: "Do I own the code and infrastructure?",
    answer:
      "Yes. You own the source code, repositories, cloud accounts and documentation. Everything is built in accounts you control, so there is no lock-in.",
  },
  {
    question: "What does a typical engagement look like?",
    answer:
      "It starts with a discovery call, followed by a written scope and architecture outline. Delivery then runs in weekly reviewed builds until launch, with a documented hand-over.",
  },
  {
    question: "Is the Scope Estimator a quotation?",
    answer:
      "No. It gives an indicative timeline for planning purposes only. A firm scope and schedule are confirmed after a discovery call.",
  },
];

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleMove = (e: React.MouseEvent<HTMLLIElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <section className="relative overflow-hidden border-b border-taupe bg-alabaster py-20 lg:py-28">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-50" />
      <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-terracotta/15 blur-[140px]" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-sage/15 blur-[140px]" />

      <div className="container-grid relative grid gap-14 lg:grid-cols-12">
        <div className="self-start lg:sticky lg:top-28 lg:col-span-4">
          <SectionHeading
            eyebrow="FAQ"
            title="Questions worth answering before we speak."
          />

          <Reveal delay={0.1}>
            <div className="mt-8 rounded-2xl border border-taupe bg-white/80 p-6 shadow-[0_8px_30px_-12px_rgba(8,16,31,0.12)] backdrop-blur">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-limestone text-terracotta">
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
                  <path d="M4 5h16v11H9l-5 4z" />
                  <path d="M8 9.5h8M8 12.5h5" />
                </svg>
              </span>
              <p className="mt-4 text-base font-semibold text-charcoal">
                Still have a question?
              </p>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                Send an inquiry and the CEO will reply personally.
              </p>
              <Link
                href="/contact"
                className="group mt-5 inline-flex items-center gap-2 rounded-full bg-terracotta px-5 py-2.5 text-sm font-medium text-white shadow-[0_10px_30px_-8px_rgba(37,99,235,0.6)] transition-all hover:-translate-y-0.5 hover:bg-terracotta-dark"
              >
                Contact us
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  &rarr;
                </span>
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-8">
          <Reveal>
            <ul className="space-y-4">
              {faqs.map((faq, index) => {
                const isOpen = openIndex === index;
                const panelId = `faq-panel-${index}`;
                const buttonId = `faq-button-${index}`;

                return (
                  <li
                    key={faq.question}
                    onMouseMove={handleMove}
                    className={`card-glow relative overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
                      isOpen
                        ? "border-terracotta/40 shadow-[0_24px_50px_-16px_rgba(37,99,235,0.25)]"
                        : "border-taupe shadow-[0_8px_30px_-12px_rgba(8,16,31,0.1)] hover:-translate-y-0.5 hover:border-terracotta/30"
                    }`}
                  >
                    <h3>
                      <motion.button
                        id={buttonId}
                        type="button"
                        whileTap={{ scale: 0.99 }}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenIndex(isOpen ? null : index)}
                        className="flex w-full items-center gap-5 px-6 py-5 text-left"
                      >
                        <span className="font-mono text-xs text-sage">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="flex-1 text-base font-medium text-charcoal sm:text-lg">
                          {faq.question}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                            isOpen
                              ? "rotate-45 border-terracotta bg-terracotta text-white"
                              : "border-taupe text-terracotta"
                          }`}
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
                            <path d="M12 5v14M5 12h14" />
                          </svg>
                        </span>
                      </motion.button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.4, ease: EASE }}
                          className="overflow-hidden"
                        >
                          <p className="max-w-2xl px-6 pb-6 pl-[4.25rem] text-sm leading-relaxed text-muted">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}