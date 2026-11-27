import type { Metadata } from "next";
import Link from "next/link";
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

export default function PrivacyPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-pine bg-linear-to-b from-midnight via-[#0A1530] to-midnight py-16 lg:py-24">
        <div className="bg-grid-dark pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute -left-24 top-0 h-96 w-96 rounded-full bg-terracotta/30 blur-[140px]" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-sage/30 blur-[140px]" />
        <div className="container-grid relative">
          <SectionHeading
            as="h1"
            tone="dark"
            eyebrow="Legal"
            title="Privacy Policy."
            description="A plain-language summary of what we collect, why, and how it is protected."
          />
        </div>
      </section>

      <section className="relative overflow-hidden bg-alabaster py-16 lg:py-24">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-50" />
        <div className="pointer-events-none absolute -left-24 top-20 h-80 w-80 rounded-full bg-terracotta/15 blur-[140px]" />

        <div className="container-grid relative">
          <div className="mx-auto max-w-3xl space-y-6">
            {sections.map((section, index) => (
              <article
                key={section.title}
                className="rounded-2xl border border-taupe bg-white p-7 shadow-[0_8px_30px_-12px_rgba(8,16,31,0.12)]"
              >
                <p className="font-mono text-xs text-sage">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-2 text-xl font-semibold text-charcoal">
                  {section.title}
                </h2>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-muted">
                  {section.body.map((text) => (
                    <p key={text}>{text}</p>
                  ))}
                </div>
              </article>
            ))}

            <p className="pt-2 text-center text-sm text-muted">
              Questions? Write to{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-terracotta transition-colors hover:text-terracotta-dark"
              >
                {siteConfig.email}
              </a>{" "}
              or return to the{" "}
              <Link
                href="/"
                className="text-terracotta transition-colors hover:text-terracotta-dark"
              >
                home page
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}