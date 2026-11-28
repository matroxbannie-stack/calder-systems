import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import HeroVisual from "@/components/HeroVisual";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Calder Systems is directed by Chaudhry Hassan Ali, CEO and CTO. Discover the engineering philosophy, principles and working approach behind the firm.",
};

const expertise = [
  "Web Platforms",
  "Backend Engineering",
  "System Architecture",
  "Database Design",
  "Cloud Infrastructure",
  "Applied AI",
  "API Development",
  "Technical Strategy",
];

const highlights = [
  ["01", "Direct involvement"],
  ["02", "Engineering focus"],
  ["03", "Clear accountability"],
];

const directions = [
  {
    code: "01 / CEO",
    title: "Business Direction",
    text: "Directs client relationships, business decisions, project scope and delivery accountability.",
    icon: (
      <>
        <path d="M3 8h18v12H3z" />
        <path d="M9 8V4h6v4M3 13h18" />
      </>
    ),
  },
  {
    code: "02 / CTO",
    title: "Technical Direction",
    text: "Directs architecture, engineering standards, technology selection and technical quality.",
    icon: (
      <>
        <path d="M9 8l-4 4 4 4M15 8l4 4-4 4" />
        <path d="M13 6l-2 12" />
      </>
    ),
  },
];

const responsibilities = [
  {
    number: "01",
    label: "Business",
    title: "Chief Executive Officer",
    description:
      "Business direction, client relationships and delivery accountability.",
    points: [
      "Direct communication from the first conversation to final handover.",
      "Project discovery, requirements and scope definition.",
      "Business strategy, proposals and delivery planning.",
      "Clear expectations, transparent decisions and accountability.",
    ],
  },
  {
    number: "02",
    label: "Technology",
    title: "Chief Technology Officer",
    description: "Engineering direction, architecture and technical quality.",
    points: [
      "System architecture and technical decision-making.",
      "Technology selection based on actual project requirements.",
      "Code quality, security and performance reviews.",
      "Scalable, maintainable and well-documented systems.",
    ],
  },
];

const workflow = [
  {
    number: "01",
    title: "Understand",
    text: "Understand the business, identify the actual problem and establish clear project requirements.",
  },
  {
    number: "02",
    title: "Architect",
    text: "Define the solution, technical architecture, milestones and delivery expectations.",
  },
  {
    number: "03",
    title: "Engineer",
    text: "Build, review and refine the solution with a focus on quality, security and usability.",
  },
  {
    number: "04",
    title: "Deliver",
    text: "Complete testing, documentation and a structured handover of the finished system.",
  },
];

const principles = [
  {
    number: "01",
    title: "Personal Accountability",
    text: "Every engagement has direct executive involvement. Responsibility is clear, decisions are owned and communication stays direct.",
    icon: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21c1.5-4.5 4.5-6 8-6s6.500 1.500 8 6" />
      </>
    ),
  },
  {
    number: "02",
    title: "Clarity Before Execution",
    text: "Requirements, expectations, architecture and scope are established before development begins.",
    icon: (
      <>
        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.500 7-10 7-10-7-10-7z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
  },
  {
    number: "03",
    title: "Engineering With Purpose",
    text: "Technology should solve a real problem. We favour practical architecture over unnecessary complexity.",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1" />
      </>
    ),
  },
  {
    number: "04",
    title: "Ownership and Transparency",
    text: "Clients retain ownership of their code, accounts and documentation. Technical decisions are communicated clearly.",
    icon: (
      <>
        <circle cx="8" cy="15" r="4" />
        <path d="M11 12l9-9M16 7l3 3" />
      </>
    ),
  },
];

const commitments = [
  {
    title: "Direct Communication",
    text: "Work directly with the executive responsible for understanding and overseeing your project.",
    icon: <path d="M4 5h16v11H9l-5 4z" />,
  },
  {
    title: "Documented Decisions",
    text: "Important requirements, scope changes and technical decisions are recorded.",
    icon: (
      <>
        <path d="M7 3h7l4 4v14H7z" />
        <path d="M14 3v4h4M10 12h5M10 16h5" />
      </>
    ),
  },
  {
    title: "Honest Recommendations",
    text: "Receive practical technical advice based on your requirements, not unnecessary complexity.",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M8 12.500l3 3 5-6" />
      </>
    ),
  },
  {
    title: "Confidentiality",
    text: "Project information is handled with discretion. An NDA can be signed before sensitive details are shared.",
    icon: (
      <>
        <path d="M5 11h14v10H5z" />
        <path d="M8 11V7a4 4 0 0 1 8 0v4" />
      </>
    ),
  },
];

const cardGlow =
  "group relative overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-[#60A5FA]/60 hover:shadow-[0_24px_55px_-16px_rgba(96,165,250,0.5)]";

const iconGlow =
  "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-all duration-300 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-terracotta group-hover:text-white group-hover:shadow-[0_0_30px_2px_rgba(96,165,250,0.75)]";

const primaryButton =
  "group inline-flex items-center gap-3 rounded-full bg-blue-600 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-500 hover:shadow-[0_0_60px_-4px_rgba(96,165,250,1)]";

function TopLine() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-linear-to-r from-transparent via-[#60A5FA] to-[#2DD4BF] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
    />
  );
}

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m5 12 4 4L19 6" />
    </svg>
  );
}

export default function AboutPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-white/10 bg-linear-to-br from-[#071326] via-[#0B1D39] to-[#102B50] py-24 text-white lg:py-32">
        <div className="bg-grid-dark pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-blue-500/20 blur-[150px]" />

        <div className="container-grid relative">
          <HeroVisual variant="about" />

          <div className="xl:max-w-[640px]">
            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-blue-300/20 bg-blue-400/10 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-blue-400" />
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-blue-200">
                About Calder Systems
              </span>
            </div>

            <p className="font-mono text-xs uppercase tracking-[0.25em] text-blue-300">
              Independent. Directly led. Engineering-focused.
            </p>

            <h1 className="mt-6 text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
              Built on clear thinking.
              <span className="block bg-linear-to-r from-blue-300 via-cyan-300 to-blue-400 bg-clip-text pb-2 text-transparent">
                Delivered with accountability.
              </span>
            </h1>

            <p className="mt-6 text-base leading-8 text-slate-300 sm:text-lg">
              Calder Systems is an independent technology and engineering firm
              focused on designing and building dependable digital systems.
              Every engagement receives direct executive involvement,
              thoughtful engineering and a clear sense of responsibility.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="#direct-access" className={primaryButton}>
                About the Firm
                <ArrowIcon />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-full border border-white/20 px-7 py-4 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#60A5FA]/70 hover:shadow-[0_0_44px_-6px_rgba(96,165,250,0.8)]"
              >
                Discuss a Project
                <ArrowIcon />
              </Link>
            </div>

            <div className="mt-14 grid gap-4 sm:grid-cols-3">
              {highlights.map(([number, label]) => (
                <div
                  key={number}
                  className={`${cardGlow} rounded-2xl border border-white/10 bg-white/5 p-4`}
                >
                  <TopLine />
                  <span className="block font-mono text-xs text-blue-300">
                    {number}
                  </span>
                  <span className="mt-2 block text-sm text-slate-200">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* DIRECT ACCESS */}
      <section
        id="direct-access"
        className="scroll-mt-20 border-b border-slate-200 bg-[#F5F8FC] py-20 lg:py-28"
      >
        <div className="container-grid">
          <Reveal className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.23em] text-blue-700">
              Direct Access
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#102039] sm:text-4xl lg:text-5xl">
              Senior-led. Hands-on. Accountable.
            </h2>
            <p className="mt-5 text-base leading-8 text-slate-600">
              One executive. Two areas of responsibility. A single point of
              accountability throughout your engagement.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-6 lg:grid-cols-12">
            <Reveal className="h-full lg:col-span-5">
              <div
                className={`${cardGlow} h-full rounded-3xl border border-white/10 bg-linear-to-br from-[#08172E] via-[#0D2443] to-[#12345B] p-8 text-white sm:p-10`}
              >
                <TopLine />
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-blue-200">
                    Executive Profile
                  </span>
                  <span className="rounded-full border border-blue-300/20 bg-blue-400/10 px-3 py-1.5 font-mono text-[9px] uppercase tracking-wider text-blue-200">
                    Calder Systems
                  </span>
                </div>

                <div className="mx-auto mt-12 flex h-36 w-36 items-center justify-center rounded-full bg-linear-to-br from-[#60A5FA] to-[#2DD4BF] p-[3px]">
                  <div className="flex h-full w-full items-center justify-center rounded-full bg-[#0B1D39]">
                    <span className="font-mono text-3xl font-semibold tracking-widest">
                      CHA
                    </span>
                  </div>
                </div>

                <div className="mt-8 text-center">
                  <h3 className="text-3xl font-semibold leading-tight tracking-tight">
                    Chaudhry Hassan Ali
                  </h3>
                  <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.25em] text-blue-300">
                    CEO & CTO
                  </p>
                  <p className="mt-5 text-sm leading-7 text-slate-300">
                    CEO and CTO of Calder Systems, personally responsible for
                    business direction, technical decisions and the overall
                    standard of every engagement.
                  </p>
                </div>

                <div className="mt-8 border-t border-white/10 pt-7">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400">
                    Areas of focus
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {expertise.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-200 transition-all duration-300 hover:border-[#60A5FA]/70 hover:shadow-[0_0_24px_-4px_rgba(96,165,250,0.8)]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex items-center gap-3 border-t border-white/10 pt-6">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-400/10 text-blue-300">
                    <CheckIcon />
                  </span>
                  <p className="text-xs leading-5 text-slate-300">
                    Direct executive involvement and technical oversight.
                  </p>
                </div>
              </div>
            </Reveal>

            <div className="flex flex-col gap-6 lg:col-span-7">
              <Reveal delay={0.08}>
                <div
                  className={`${cardGlow} rounded-3xl border border-slate-200 bg-white p-8 sm:p-10`}
                >
                  <TopLine />
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-blue-700">
                    A personal approach to engineering
                  </p>
                  <h3 className="mt-5 text-2xl font-semibold leading-snug tracking-tight text-[#102039] sm:text-3xl">
                    Technology should be dependable, understandable and built
                    around real business needs.
                  </h3>
                  <div className="mt-6 space-y-4 border-l-2 border-blue-200 pl-5 text-sm leading-8 text-slate-600">
                    <p>
                      As CEO and CTO of Calder Systems, Chaudhry Hassan Ali
                      directs the firm across both business and technical
                      responsibilities.
                    </p>
                    <p>
                      His approach centres on understanding the problem before
                      choosing the technology, defining expectations before
                      development and maintaining direct involvement
                      throughout delivery.
                    </p>
                    <p>
                      The objective is straightforward: build systems that
                      serve their intended purpose, remain maintainable and
                      give clients clarity about what is being delivered.
                    </p>
                  </div>
                </div>
              </Reveal>

              <div className="grid flex-1 gap-6 sm:grid-cols-2">
                {directions.map((item, index) => (
                  <Reveal
                    key={item.code}
                    delay={0.12 + index * 0.05}
                    className="h-full"
                  >
                    <div
                      className={`${cardGlow} h-full rounded-3xl border border-slate-200 bg-white p-7`}
                    >
                      <TopLine />
                      <span className={`${iconGlow} bg-blue-50 text-blue-700`}>
                        <Icon>{item.icon}</Icon>
                      </span>
                      <p className="mt-6 font-mono text-xs text-blue-700">
                        {item.code}
                      </p>
                      <h4 className="mt-3 text-xl font-semibold text-[#102039]">
                        {item.title}
                      </h4>
                      <p className="mt-3 text-sm leading-7 text-slate-600">
                        {item.text}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ROLES & RESPONSIBILITIES */}
      <section className="border-b border-slate-200 bg-white py-20 lg:py-28">
        <div className="container-grid">
          <SectionHeading
            eyebrow="Roles & Responsibilities"
            title="Business vision meets technical execution."
            description="Business and engineering decisions remain directly accountable to one person."
          />

          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            {responsibilities.map((item, index) => (
              <Reveal key={item.number} delay={index * 0.08} className="h-full">
                <article
                  className={`${cardGlow} h-full rounded-3xl border border-slate-200 bg-[#F8FAFD] p-8 sm:p-10`}
                >
                  <TopLine />
                  <div className="flex items-center justify-between gap-4">
                    <span className="bg-linear-to-r from-blue-600 to-teal-500 bg-clip-text font-mono text-5xl font-semibold text-transparent">
                      {item.number}
                    </span>
                    <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 font-mono text-[9px] uppercase tracking-widest text-blue-700">
                      {item.label}
                    </span>
                  </div>
                  <h3 className="mt-8 text-2xl font-semibold tracking-tight text-[#102039] sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {item.description}
                  </p>
                  <ul className="mt-8 space-y-3">
                    {item.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm leading-6 text-slate-700"
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                          <CheckIcon />
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WORKING APPROACH */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#08172D] py-20 text-white lg:py-28">
        <div className="bg-grid-dark pointer-events-none absolute inset-0" />
        <div className="container-grid relative">
          <Reveal className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.23em] text-blue-300">
              Our Approach
            </p>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
              A disciplined process.
              <span className="block text-blue-300">Clear at every stage.</span>
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300">
              Good engineering is not only about writing code. It is about
              making the right decisions, communicating clearly and taking
              responsibility for the complete delivery process.
            </p>
          </Reveal>

          <div className="relative mt-16">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-7 hidden h-px bg-linear-to-r from-[#60A5FA] to-[#2DD4BF] lg:block"
            />
            <div className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {workflow.map((item, index) => (
                <Reveal
                  key={item.number}
                  delay={index * 0.07}
                  className="h-full"
                >
                  <div className="flex h-full flex-col">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full border border-blue-300/40 bg-[#0B1D39] font-mono text-sm text-blue-200">
                      {item.number}
                    </span>
                    <article
                      className={`${cardGlow} mt-6 flex-1 rounded-2xl border border-white/10 bg-[#0D2240] p-7`}
                    >
                      <TopLine />
                      <h3 className="text-xl font-semibold">{item.title}</h3>
                      <p className="mt-4 text-sm leading-7 text-slate-300">
                        {item.text}
                      </p>
                    </article>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="border-b border-slate-200 bg-[#F5F8FC] py-20 lg:py-28">
        <div className="container-grid">
          <SectionHeading
            eyebrow="Engineering Philosophy"
            title="The principles behind every decision."
            description="A consistent set of standards guides how Calder Systems approaches technology, communication and delivery."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {principles.map((item, index) => (
              <Reveal
                key={item.number}
                delay={(index % 2) * 0.08}
                className="h-full"
              >
                <article
                  className={`${cardGlow} h-full rounded-3xl border border-slate-200 bg-white p-8 sm:p-9`}
                >
                  <TopLine />
                  <div className="flex items-center justify-between gap-4">
                    <span className={`${iconGlow} bg-blue-50 text-blue-700`}>
                      <Icon>{item.icon}</Icon>
                    </span>
                    <span className="font-mono text-xs tracking-widest text-blue-700">
                      PRINCIPLE / {item.number}
                    </span>
                  </div>
                  <h3 className="mt-7 text-xl font-semibold text-[#102039] sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm leading-8 text-slate-600">
                    {item.text}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* COMMITMENTS */}
      <section className="relative overflow-hidden border-b border-white/10 bg-linear-to-br from-[#09172D] via-[#0D2340] to-[#102D50] py-20 text-white lg:py-28">
        <div className="bg-grid-dark pointer-events-none absolute inset-0" />
        <div className="container-grid relative">
          <SectionHeading
            tone="dark"
            eyebrow="Our Commitments"
            title="What you can expect from us."
            description="Professional standards that guide every client relationship and project engagement."
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {commitments.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.06} className="h-full">
                <article
                  className={`${cardGlow} h-full rounded-2xl border border-white/10 bg-white/5 p-7`}
                >
                  <TopLine />
                  <span className={`${iconGlow} bg-blue-400/10 text-blue-300`}>
                    <Icon>{item.icon}</Icon>
                  </span>
                  <h3 className="mt-7 text-lg font-semibold">{item.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-slate-300">
                    {item.text}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-white py-20 lg:py-28">
        <div className="container-grid">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-[#08172D] via-[#102A4B] to-[#123B67] px-8 py-14 text-white sm:px-14 sm:py-20">
              <div className="bg-grid-dark pointer-events-none absolute inset-0" />
              <div className="relative flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-2xl">
                  <p className="font-mono text-xs uppercase tracking-[0.23em] text-blue-300">
                    Start a Conversation
                  </p>
                  <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                    Have a meaningful project in mind?
                    <span className="block text-blue-300">
                      Let us discuss it.
                    </span>
                  </h2>
                  <p className="mt-6 max-w-xl text-sm leading-8 text-slate-300 sm:text-base">
                    Share your requirements with Calder Systems and start a
                    direct conversation with Chaudhry Hassan Ali about your
                    project.
                  </p>
                  <p className="mt-5 font-mono text-[10px] uppercase tracking-widest text-slate-400">
                    Current coverage: {siteConfig.coverage}
                  </p>
                </div>

                <div className="shrink-0">
                  <Link href="/contact" className={primaryButton}>
                    Initiate a Project
                    <ArrowIcon />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}