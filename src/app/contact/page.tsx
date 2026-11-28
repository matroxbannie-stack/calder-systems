import type { Metadata } from "next";
import type { ReactNode } from "react";
import HeroVisual from "@/components/HeroVisual";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ContactForm from "@/components/contact/ContactForm";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Send a project brief and receive a personal reply from the CEO within 24 hours.",
};

type Info = {
  title: string;
  text: string;
  icon: ReactNode;
};

const infos: Info[] = [
  {
    title: "Personal reply within 24 hours",
    text: "Every inquiry is read by the CEO, not a sales team.",
    icon: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 7.5V12l3 2" />
      </>
    ),
  },
  {
    title: "NDA before details",
    text: "Tick the NDA option and a mutual NDA is sent before any detailed discussion.",
    icon: (
      <>
        <path d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6z" />
        <path d="M8.5 12l2.5 2.5L16 9.5" />
      </>
    ),
  },
  {
    title: "Reference ID on submit",
    text: "You receive a reference ID immediately so you can track the conversation.",
    icon: (
      <>
        <path d="M7 3h7l4 4v14H7z" />
        <path d="M14 3v4h4M10 12h5M10 16h5" />
      </>
    ),
  },
];

const nextSteps = [
  {
    code: "01",
    title: "Brief received",
    text: "Your message is stored securely and you get a reference ID straight away.",
  },
  {
    code: "02",
    title: "Personal review",
    text: "The CEO reads your brief and prepares an honest view on fit, scope and approach.",
  },
  {
    code: "03",
    title: "Reply within 24 hours",
    text: "You receive a direct response with suggested next steps, usually a short discovery call.",
  },
];

const briefChecklist = [
  "What you want to build or improve, in a few sentences",
  "Who will use it and what problem it solves",
  "Any existing systems, tools or code it must work with",
  "Your target timeline and any hard deadlines",
  "A rough budget range, if you have one in mind",
];

const engagements: Info[] = [
  {
    title: "New product build",
    text: "From written scope to launch and hand-over.",
    icon: (
      <>
        <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" />
        <path d="M4 7.5l8 4.5 8-4.5M12 12v9" />
      </>
    ),
  },
  {
    title: "Existing system review",
    text: "Architecture and code review with a practical plan.",
    icon: (
      <>
        <circle cx="11" cy="11" r="6.5" />
        <path d="M16 16l4.5 4.5M8.5 11l2 2 3.5-4" />
      </>
    ),
  },
  {
    title: "Ongoing support",
    text: "Retainer for features, fixes and improvements.",
    icon: (
      <>
        <path d="M20 12a8 8 0 10-2.4 5.7" />
        <path d="M20 5v5h-5" />
        <path d="M12 8v4l2.5 1.5" />
      </>
    ),
  },
  {
    title: "Technical advisory",
    text: "Guidance for your team on key technical decisions.",
    icon: (
      <>
        <path d="M4 5h16v11H9l-5 4z" />
        <path d="M8 9.5h8M8 12.5h5" />
      </>
    ),
  },
];

const faqs = [
  {
    q: "Is my brief kept confidential?",
    a: "Yes. Briefs are read only by the CEO. Tick the NDA option and a mutual NDA is sent before any detailed discussion.",
  },
  {
    q: "Do I need a complete specification?",
    a: "No. A short, honest description is enough. Shaping the scope together is part of the first conversation.",
  },
  {
    q: "What if I am not sure what I need yet?",
    a: "That is a common starting point. Describe the problem and the CEO will suggest the most sensible first step.",
  },
  {
    q: "What happens after I submit?",
    a: "You receive a reference ID immediately and a personal reply within 24 hours.",
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-pine bg-linear-to-b from-midnight via-[#0A1530] to-midnight py-24 lg:py-36">
        <div className="bg-grid-dark pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute -left-24 top-0 h-96 w-96 rounded-full bg-terracotta/30 blur-[140px]" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-sage/30 blur-[140px]" />
        <div className="container-grid relative">
          <HeroVisual variant="contact" />
          <div className="xl:max-w-[640px]">
            <SectionHeading
              as="h1"
              tone="dark"
              eyebrow="Contact"
              title="Tell the CEO what you are building."
              description="Share a short brief. You will receive a personal response with a clear view on scope, approach and timeline."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              {[
                "Personal reply in 24 hours",
                "NDA available",
                "No sales team",
              ].map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-white/15 bg-white/5 px-4 py-2 font-mono text-[11px] uppercase tracking-widest text-cream/80"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-b border-taupe bg-alabaster py-16 lg:py-24">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-50" />
        <div className="pointer-events-none absolute -left-24 top-20 h-80 w-80 rounded-full bg-terracotta/15 blur-[140px]" />
        <div className="pointer-events-none absolute -right-24 bottom-20 h-80 w-80 rounded-full bg-sage/15 blur-[140px]" />

        <div className="container-grid relative grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <Reveal>
              <div className="rounded-2xl border border-taupe bg-white p-7 shadow-[0_8px_30px_-12px_rgba(8,16,31,0.12)]">
                <p className="font-mono text-[11px] uppercase tracking-widest text-muted">
                  What happens next
                </p>
                <ul className="mt-6 space-y-6">
                  {infos.map((info) => (
                    <li key={info.title} className="flex items-start gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-limestone text-terracotta">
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
                          {info.icon}
                        </svg>
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-charcoal">
                          {info.title}
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-muted">
                          {info.text}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div className="rounded-2xl border border-taupe bg-white p-7 shadow-[0_8px_30px_-12px_rgba(8,16,31,0.12)]">
                <p className="font-mono text-[11px] uppercase tracking-widest text-muted">
                  What to include in your brief
                </p>
                <ul className="mt-5 space-y-3">
                  {briefChecklist.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-charcoal"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sage/15 text-sage">
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5" />
                        </svg>
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="relative overflow-hidden rounded-2xl border border-pine bg-linear-to-br from-midnight to-[#0A1530] p-7 text-cream shadow-[0_24px_50px_-16px_rgba(8,16,31,0.5)]">
                <div className="bg-grid-dark pointer-events-none absolute inset-0" />
                <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-terracotta/30 blur-[90px]" />
                <div className="relative">
                  <p className="font-mono text-[11px] uppercase tracking-widest text-cream/50">
                    Prefer email?
                  </p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="mt-3 block break-all text-lg font-semibold text-white transition-colors hover:text-[#60A5FA]"
                  >
                    {siteConfig.email}
                  </a>
                  <p className="mt-3 text-sm leading-relaxed text-cream/70">
                    Read personally by the {siteConfig.ceoTitle}.
                  </p>
                  <p className="mt-4 font-mono text-xs text-cream/50">
                    {siteConfig.coverage}
                  </p>
                </div>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>

      <section className="border-b border-taupe bg-white py-16 lg:py-24">
        <div className="container-grid">
          <Reveal className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-terracotta">
              After you submit
            </p>
            <h2 className="mt-4 text-3xl font-semibold text-charcoal md:text-4xl">
              What to expect, step by step.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              A simple, transparent sequence from your first message to a clear
              plan.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {nextSteps.map((step, index) => (
              <Reveal key={step.code} delay={index * 0.05} className="h-full">
                <div className="h-full rounded-2xl border border-taupe bg-white p-7 shadow-[0_8px_30px_-12px_rgba(8,16,31,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-terracotta">
                  <p className="font-mono text-3xl font-semibold text-terracotta">
                    {step.code}
                  </p>
                  <h3 className="mt-5 text-lg font-semibold text-charcoal">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {step.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-b border-pine bg-linear-to-b from-midnight via-[#0A1530] to-midnight py-16 lg:py-24">
        <div className="bg-grid-dark pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-[#60A5FA]/15 blur-[140px]" />
        <div className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-[#2DD4BF]/10 blur-[140px]" />
        <div className="container-grid relative">
          <SectionHeading
            tone="dark"
            eyebrow="How we can help"
            title="Ways to work together."
            description="Not sure which fits? Describe your situation and the CEO will recommend the right starting point."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {engagements.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.1} className="h-full">
                <div className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur transition-all duration-300 hover:-translate-y-2 hover:border-[#60A5FA]/50 hover:bg-white/10 hover:shadow-[0_24px_60px_-18px_rgba(96,165,250,0.55)]">
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-linear-to-r from-transparent via-[#60A5FA] to-[#2DD4BF] opacity-40 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#60A5FA]/20 opacity-0 blur-[50px] transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="relative">
                    <div className="flex items-start justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#60A5FA]/30 bg-linear-to-br from-[#60A5FA]/20 to-[#2DD4BF]/20 text-[#60A5FA] transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:text-[#2DD4BF]">
                        <svg
                          width="24"
                          height="24"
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
                      <span className="font-mono text-sm text-cream/30 transition-colors duration-300 group-hover:text-[#60A5FA]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-6 text-lg font-semibold text-cream">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-cream/70">
                      {item.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-alabaster py-16 lg:py-24">
        <style>{`
          @keyframes faqAnswerIn {
            from { opacity: 0; transform: translateY(-8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          details[open] .faq-answer {
            animation: faqAnswerIn 0.4s ease both;
          }
          @media (prefers-reduced-motion: reduce) {
            details[open] .faq-answer { animation: none; }
          }
        `}</style>
        <div className="container-grid">
          <Reveal className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-terracotta">
              FAQ
            </p>
            <h2 className="mt-4 text-3xl font-semibold text-charcoal md:text-4xl">
              Before you reach out.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Short answers to what people usually ask first.
            </p>
          </Reveal>
          <div className="mt-12 max-w-3xl space-y-4">
            {faqs.map((faq, index) => (
              <Reveal key={faq.q} delay={index * 0.08}>
                <details className="group relative overflow-hidden rounded-2xl border border-taupe bg-white shadow-[0_8px_30px_-12px_rgba(8,16,31,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-[#60A5FA]/60 hover:shadow-[0_20px_45px_-16px_rgba(96,165,250,0.45)] open:border-[#60A5FA]/60">
                  <div className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-linear-to-b from-[#60A5FA] to-[#2DD4BF] opacity-0 transition-opacity duration-300 group-open:opacity-100" />
                  <summary className="flex cursor-pointer list-none items-center gap-4 p-6 text-base font-semibold text-charcoal">
                    <span className="font-mono text-sm text-terracotta">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1">{faq.q}</span>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-taupe text-xl leading-none text-terracotta transition-all duration-300 group-hover:border-[#60A5FA] group-open:rotate-45 group-open:border-[#60A5FA] group-open:bg-[#60A5FA]/10">
                      +
                    </span>
                  </summary>
                  <p className="faq-answer px-6 pb-6 pl-[4.25rem] text-sm leading-relaxed text-muted">
                    {faq.a}
                  </p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}