import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Calder Systems collects, uses and protects the information you share through this website.",
};

const sections = [
  {
    title: "Information we collect",
    body: [
      "When you submit the contact form, we collect your full name, work email, organization, engagement preferences, budget tier, timeline and the project brief you write.",
      "We do not use advertising trackers, and we do not sell or rent your information to anyone.",
    ],
  },
  {
    title: "How we use it",
    body: [
      "Your details are used only to read and respond to your inquiry, to assign you a reference ID and to follow up on the conversation.",
      "If you request an NDA, the information is used to prepare and send it before any detailed discussion.",
    ],
  },
  {
    title: "Storage and security",
    body: [
      "Inquiries are stored in a managed PostgreSQL database and are accessible only to the CEO through a protected console.",
      "We apply reasonable technical measures to protect your information, but no system is completely secure.",
    ],
  },
  {
    title: "Email",
    body: [
      "We send emails only in direct response to your inquiry, such as an acknowledgement or a reply. We do not send marketing newsletters.",
    ],
  },
  {
    title: "Retention and your rights",
    body: [
      "We keep inquiry records for as long as needed to respond and to maintain a reasonable business record.",
      `You may ask us to access, correct or delete your information at any time by writing to ${siteConfig.email}.`,
    ],
  },
  {
    title: "Changes to this policy",
    body: [
      "We may update this policy from time to time. The latest version will always be available on this page.",
    ],
  },
];

const keyPoints = [
  {
    href: "#privacy-1",
    label: "Tracking",
    text: "No advertising trackers",
    icon: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M6 6l12 12" />
      </>
    ),
  },
  {
    href: "#privacy-3",
    label: "Access",
    text: "CEO only",
    icon: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21c1.5-4.5 4.5-6 8-6s6.5 1.5 8 6" />
      </>
    ),
  },
  {
    href: "#privacy-4",
    label: "Email",
    text: "No marketing newsletters",
    icon: (
      <>
        <path d="M3 6h18v12H3z" />
        <path d="M3 7l9 6 9-6" />
      </>
    ),
  },
  {
    href: "#privacy-5",
    label: "Your rights",
    text: "Access, correct or delete",
    icon: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M8 12.5l3 3 5-6" />
      </>
    ),
  },
];

function PrivacyVisual() {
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
            <path d="M5 11h14v10H5z" />
            <path d="M8 11V7a4 4 0 0 1 8 0v4" />
            <path d="M12 15v2.5" />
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

export default function PrivacyPage() {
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
                title="Privacy Policy."
                description="A plain-language summary of what we collect, why, and how it is protected."
              />
            </div>
            <PrivacyVisual />
          </div>
        </div>
      </section>

      <section className="relative bg-alabaster py-16 lg:py-24">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-50" />

        <div className="container-grid relative grid items-start gap-10 lg:grid-cols-12">
          <aside className="hidden lg:sticky lg:top-28 lg:col-span-4 lg:block">
            <nav
              aria-label="Privacy policy sections"
              className="rounded-3xl border border-taupe bg-white p-6 shadow-[0_8px_30px_-12px_rgba(8,16,31,0.12)]"
            >
              <p className="font-mono text-[11px] uppercase tracking-widest text-muted">
                On this page
              </p>
              <ol className="mt-4 space-y-1">
                {sections.map((section, index) => (
                  <li key={section.title}>
                    <a
                      href={`#privacy-${index + 1}`}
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
                id={`privacy-${index + 1}`}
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
                      <div className="min-w-0">
                        <h2 className="text-xl font-semibold text-charcoal sm:text-2xl">
                          {section.title}
                        </h2>
                        <div className="mt-4 space-y-3 break-words text-sm leading-7 text-muted">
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