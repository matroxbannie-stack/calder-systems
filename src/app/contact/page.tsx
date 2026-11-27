import type { Metadata } from "next";
import type { ReactNode } from "react";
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

const engagements = [
  {
    title: "New product build",
    text: "From written scope to launch and hand-over.",
  },
  {
    title: "Existing system review",
    text: "Architecture and code review with a practical plan.",
  },
  {
    title: "Ongoing support",
    text: "Retainer for features, fixes and improvements.",
  },
  {
    title: "Technical advisory",
    text: "Guidance for your team on key technical decisions.",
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
      <section className="relative overflow-hidden border-b border-pine bg-linear-to-b from-midnight via-[#0A1530] to-midnight py-20 lg:py-28">
        <div className="bg-grid-dark pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute -left-24 top-0 h-96 w-96 rounded-full bg-terracotta/30 blur-[140px]" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-sage/30 blur-[140px]" />
        <div className="container-grid relative">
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
        <div className="container-grid relative">
          <SectionHeading
            tone="dark"
            eyebrow="How we can help"
            title="Ways to work together."
            description="Not sure which fits? Describe your situation and the CEO will recommend the right starting point."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {engagements.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05} className="h-full">
                <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur">
                  <h3 className="text-lg font-semibold text-cream">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-cream/70">
                    {item.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-alabaster py-16 lg:py-24">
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
            {faqs.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-2xl border border-taupe bg-white p-6"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-charcoal">
                  {faq.q}
                  <span className="text-xl text-terracotta transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}