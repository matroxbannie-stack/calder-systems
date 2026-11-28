import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "The terms that apply when you use the Calder Systems website and submit a project inquiry.",
};

const sections = [
  {
    title: "Use of this website",
    body: [
      "This website provides information about our services and a way to submit project inquiries. By using it, you agree to these terms.",
      "You agree not to misuse the site, attempt to disrupt it, or submit false or unlawful content through the contact form.",
    ],
  },
  {
    title: "Inquiries are not contracts",
    body: [
      "Submitting an inquiry does not create a client relationship or any obligation on either side.",
      "Any engagement begins only after a written scope and agreement have been confirmed by both parties.",
    ],
  },
  {
    title: "Scope Estimator",
    body: [
      "The Scope Estimator gives an indicative timeline for planning purposes only. It is not a quotation, an offer or a commitment.",
      "A firm scope, schedule and price are confirmed in writing after a discovery call.",
    ],
  },
  {
    title: "Intellectual property",
    body: [
      "The content, design and code of this website belong to Calder Systems unless stated otherwise. You may not copy or reuse them without permission.",
      "Ownership of work delivered to clients is defined in the written agreement for each engagement.",
    ],
  },
  {
    title: "Case studies",
    body: [
      "Case studies on this website are representative summaries of our work. Details may be generalized to protect client confidentiality.",
    ],
  },
  {
    title: "Limitation of liability",
    body: [
      "The website is provided as is. To the fullest extent permitted by law, we are not liable for losses arising from your use of the site or reliance on its content.",
    ],
  },
  {
    title: "Changes to these terms",
    body: [
      "We may update these terms from time to time. The latest version will always be available on this page.",
    ],
  },
];

const keyPoints = [
  {
    href: "#term-2",
    label: "Inquiries",
    text: "Not a contract",
    icon: <path d="M4 5h16v11H9l-5 4z" />,
  },
  {
    href: "#term-3",
    label: "Estimates",
    text: "Indicative only",
    icon: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 7.5V12l3 2" />
      </>
    ),
  },
  {
    href: "#term-4",
    label: "Ownership",
    text: "Defined in writing",
    icon: (
      <>
        <circle cx="8" cy="15" r="4" />
        <path d="M11 12l9-9M16 7l3 3" />
      </>
    ),
  },
  {
    href: "#term-5",
    label: "Case studies",
    text: "Representative summaries",
    icon: (
      <>
        <path d="M7 3h7l4 4v14H7z" />
        <path d="M14 3v4h4M10 12h5M10 16h5" />
      </>
    ),
  },
];

function LegalVisual() {
  return (
    <div className="hidden w-[460px] shrink-0 xl:block">
      <div className="relative mx-auto flex h-44 w-44 items-center justify-center">
        <span
          aria-hidden="true"
          className="absolute inset-0 animate-[spin_40s_linear_infinite] rounded-full border border-dashed border-[#60A5FA]/40 motion-reduce:animate-none"
        />
        <span
          aria-hidden="true"
          className="absolute inset-5 rounded-full border border-white/10"
        />
        <span className="relative flex h-24 w-24 items-center justify-center rounded-3xl border border-[#60A5FA]/40 bg-linear-to-br from-[#60A5FA]/25 to-[#2DD4BF]/15 text-white transition-all duration-300 hover:scale-110 hover:shadow-[0_0_44px_0_rgba(96,165,250,0.75)]">
          <svg
            aria-hidden="true"
            width="48"
            height="48"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 3l8 3v6c0 4.500-3.200 7.800-8 9-4.800-1.200-8-4.500-8-9V6z" />
            <path d="M8.500 12l2.500 2.500L16 9.500" />
          </svg>
        </span>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4">
        {keyPoints.map((point) => (
          <a
            key={point.href}
            href={point.href}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-4 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#60A5FA]/60 hover:shadow-[0_24px_55px_-16px_rgba(96,165,250,0.5)]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-linear-to-r from-transparent via-[#60A5FA] to-[#2DD4BF] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#60A5FA]/15 text-[#60A5FA] transition-all duration-300 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-terracotta group-hover:text-white group-hover:shadow-[0_0_30px_2px_rgba(96,165,250,0.75)]">
              <svg
                aria-hidden="true"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {point.icon}
              </svg>
            </span>
            <span className="mt-3 block font-mono text-[10px] uppercase tracking-widest text-cream/50">
              {point.label}
            </span>
            <span className="mt-1 block text-sm font-semibold text-cream">
              {point.text}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}

export default function TermsPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-pine bg-linear-to-b from-midnight via-[#0A1530] to-midnight py-16 lg:py-20">
        <div className="bg-grid-dark pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute -left-24 top-0 h-96 w-96 rounded-full bg-terracotta/30 blur-[140px]" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-sage/30 blur-[140px]" />
        <div className="container-grid relative">
          <div className="flex items-center justify-between gap-12">
            <div className="max-w-[600px]">
              <SectionHeading
                as="h1"
                tone="dark"
                eyebrow="Legal"
                title="Terms of Use."
                description="The simple ground rules for using this website and sending us an inquiry."
              />
            </div>
            <LegalVisual />
          </div>
        </div>
      </section>

      <section className="relative bg-alabaster py-16 lg:py-24">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-50" />

        <div className="container-grid relative grid items-start gap-10 lg:grid-cols-12">
          <aside className="hidden lg:sticky lg:top-28 lg:col-span-4 lg:block">
            <nav
              aria-label="Terms sections"
              className="rounded-3xl border border-taupe bg-white p-6 shadow-[0_8px_30px_-12px_rgba(8,16,31,0.12)]"
            >
              <p className="font-mono text-[11px] uppercase tracking-widest text-muted">
                On this page
              </p>
              <ol className="mt-4 space-y-1">
                {sections.map((section, index) => (
                  <li key={section.title}>
                    <a
                      href={`#term-${index + 1}`}
                      className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-charcoal transition-colors hover:bg-limestone hover:text-terracotta"
                    >
                      <span className="font-mono text-xs text-terracotta">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {section.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <div className="space-y-6 lg:col-span-8">
            {sections.map((section, index) => (
              <div
                key={section.title}
                id={`term-${index + 1}`}
                className="scroll-mt-28"
              >
                <Reveal delay={index * 0.03}>
                  <article className="group relative overflow-hidden rounded-3xl border border-taupe bg-white p-7 shadow-[0_8px_30px_-12px_rgba(8,16,31,0.12)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#60A5FA]/60 hover:shadow-[0_24px_55px_-16px_rgba(96,165,250,0.5)] sm:p-9">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-linear-to-b from-[#60A5FA] to-[#2DD4BF] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />
                    <div className="flex items-start gap-5">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-limestone font-mono text-sm text-terracotta transition-all duration-300 group-hover:scale-110 group-hover:bg-terracotta group-hover:text-white group-hover:shadow-[0_0_30px_2px_rgba(96,165,250,0.75)]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h2 className="text-xl font-semibold text-charcoal sm:text-2xl">
                          {section.title}
                        </h2>
                        <div className="mt-4 space-y-3 text-sm leading-7 text-muted">
                          {section.body.map((text) => (
                            <p key={text}>{text}</p>
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              </div>
            ))}

            <div className="relative overflow-hidden rounded-3xl bg-midnight p-8 sm:p-10">
              <div className="bg-grid-dark pointer-events-none absolute inset-0" />
              <p className="relative text-sm leading-7 text-cream/80">
                Questions? Write to{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="break-all font-semibold text-white underline decoration-[#60A5FA] underline-offset-4 transition-colors hover:text-[#60A5FA]"
                >
                  {siteConfig.email}
                </a>{" "}
                or return to the{" "}
                <Link
                  href="/"
                  className="font-semibold text-white underline decoration-[#60A5FA] underline-offset-4 transition-colors hover:text-[#60A5FA]"
                >
                  home page
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}