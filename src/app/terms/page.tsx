import type { Metadata } from "next";
import Link from "next/link";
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

export default function TermsPage() {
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
            title="Terms of Use."
            description="The simple ground rules for using this website and sending us an inquiry."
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