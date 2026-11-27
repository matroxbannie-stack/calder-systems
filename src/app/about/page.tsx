import type { Metadata } from "next";
import Link from "next/link";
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
    description:
      "Engineering direction, architecture and technical quality.",
    points: [
      "System architecture and technical decision-making.",
      "Technology selection based on actual project requirements.",
      "Code quality, security and performance reviews.",
      "Scalable, maintainable and well-documented systems.",
    ],
  },
];

const principles = [
  {
    number: "01",
    title: "Personal Accountability",
    text: "Every engagement has direct executive involvement. Responsibility is clear, decisions are owned and communication stays direct.",
  },
  {
    number: "02",
    title: "Clarity Before Execution",
    text: "Requirements, expectations, architecture and scope are established before development begins.",
  },
  {
    number: "03",
    title: "Engineering With Purpose",
    text: "Technology should solve a real problem. We favour practical architecture over unnecessary complexity.",
  },
  {
    number: "04",
    title: "Ownership and Transparency",
    text: "Clients retain ownership of their code, accounts and documentation. Technical decisions are communicated clearly.",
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

const commitments = [
  {
    title: "Direct Communication",
    text: "Work directly with the executive responsible for understanding and overseeing your project.",
  },
  {
    title: "Documented Decisions",
    text: "Important requirements, scope changes and technical decisions are recorded.",
  },
  {
    title: "Honest Recommendations",
    text: "Receive practical technical advice based on your requirements, not unnecessary complexity.",
  },
  {
    title: "Confidentiality",
    text: "Project information is handled with discretion. An NDA can be signed before sensitive details are shared.",
  },
];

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
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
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
      <section className="relative isolate overflow-hidden border-b border-white/10 bg-linear-to-br from-[#071326] via-[#0B1D39] to-[#102B50] py-24 text-white lg:py-32">
        <div className="pointer-events-none absolute inset-0 opacity-[0.13] [background-image:linear-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:64px_64px]" />
        <div className="pointer-events-none absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-blue-500/20 blur-[150px]" />
        <div className="pointer-events-none absolute -bottom-40 left-0 h-[400px] w-[400px] rounded-full bg-cyan-400/10 blur-[130px]" />

        <div className="container-grid relative">
          <Reveal className="max-w-4xl">
            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-blue-300/20 bg-blue-400/10 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-blue-400" />
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-blue-200">
                About Calder Systems
              </span>
            </div>

            <p className="font-mono text-xs uppercase tracking-[0.25em] text-blue-300">
              Independent. Directly led. Engineering-focused.
            </p>

            <h1 className="mt-6 text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl lg:text-7xl">
              Built on clear thinking.
              <span className="block bg-linear-to-r from-blue-300 via-cyan-300 to-blue-400 bg-clip-text text-transparent">
                Delivered with accountability.
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              Calder Systems is an independent technology and engineering firm
              focused on designing and building dependable digital systems.
              Every engagement receives direct executive involvement,
              thoughtful engineering and a clear sense of responsibility.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="#direct-access"
                className="group inline-flex items-center gap-3 rounded-full bg-blue-600 px-7 py-4 text-sm font-semibold text-white transition-all hover:-translate-y-1 hover:bg-blue-500"
              >
                About the Firm
                <ArrowIcon />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-full border border-white/20 px-7 py-4 text-sm font-medium text-white transition-all hover:border-blue-300/60 hover:bg-white/5"
              >
                Discuss a Project
                <ArrowIcon />
              </Link>
            </div>

            <div className="mt-16 grid gap-6 border-t border-white/10 pt-8 sm:grid-cols-3">
              {[
                ["01", "Direct involvement"],
                ["02", "Engineering focus"],
                ["03", "Clear accountability"],
              ].map(([number, label]) => (
                <div key={number} className="flex items-center gap-4">
                  <span className="font-mono text-xs text-blue-300">
                    {number}
                  </span>
                  <span className="text-sm text-slate-300">{label}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* DIRECT ACCESS */}
      <section
        id="direct-access"
        className="relative overflow-hidden border-b border-slate-200 bg-[#F5F8FC] py-20 lg:py-28"
      >
        <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-blue-200/30 blur-[130px]" />

        <div className="container-grid relative">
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

          <div className="mt-14 grid gap-8 lg:grid-cols-12">
            {/* Executive profile card */}
            <Reveal className="lg:col-span-5">
              <div className="relative h-full overflow-hidden rounded-3xl border border-white/10 bg-linear-to-br from-[#08172E] via-[#0D2443] to-[#12345B] p-8 text-white shadow-[0_30px_80px_-25px_rgba(8,23,46,0.45)] sm:p-10">
                <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-blue-500/20 blur-[100px]" />
                <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-cyan-400/10 blur-[100px]" />

                <div className="relative">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-blue-200">
                      Executive Profile
                    </span>
                    <span className="rounded-full border border-blue-300/20 bg-blue-400/10 px-3 py-1.5 font-mono text-[9px] uppercase tracking-wider text-blue-200">
                      Calder Systems
                    </span>
                  </div>

                  <div className="mt-12 flex h-28 w-28 items-center justify-center rounded-3xl border border-blue-300/25 bg-linear-to-br from-blue-500/30 to-cyan-400/10 shadow-[0_15px_50px_-15px_rgba(37,99,235,0.6)]">
                    <span className="font-mono text-3xl font-semibold tracking-widest text-white">
                      CHA
                    </span>
                  </div>

                  <p className="mt-10 font-mono text-[10px] uppercase tracking-[0.25em] text-blue-300">
                    CEO & CTO
                  </p>

                  <h3 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                    Chaudhry Hassan Ali
                  </h3>

                  <div className="mt-6 h-px w-24 bg-linear-to-r from-blue-400 to-cyan-300" />

                  <p className="mt-6 text-sm leading-7 text-slate-300">
                    CEO and CTO of Calder Systems, personally responsible for
                    business direction, technical decisions and the overall
                    standard of every engagement.
                  </p>

                  <div className="mt-9 border-t border-white/10 pt-7">
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400">
                      Areas of focus
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {expertise.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-200 transition-colors hover:border-blue-300/40 hover:bg-blue-400/10"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-9 flex items-center gap-3 border-t border-white/10 pt-6">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-400/10 text-blue-300">
                      <CheckIcon />
                    </span>
                    <p className="text-xs leading-5 text-slate-300">
                      Direct executive involvement and technical oversight.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Introduction */}
            <div className="flex flex-col gap-6 lg:col-span-7">
              <Reveal delay={0.08}>
                <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-[0_15px_50px_-30px_rgba(15,35,65,0.2)] sm:p-10">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-blue-700">
                    A personal approach to engineering
                  </p>

                  <h3 className="mt-5 text-2xl font-semibold leading-snug tracking-tight text-[#102039] sm:text-3xl">
                    Technology should be dependable, understandable and built
                    around real business needs.
                  </h3>

                  <div className="mt-6 space-y-4 text-sm leading-8 text-slate-600">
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

              <div className="grid gap-5 sm:grid-cols-2">
                <Reveal delay={0.12}>
                  <div className="h-full rounded-3xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl">
                    <span className="font-mono text-xs text-blue-700">
                      01 / CEO
                    </span>
                    <h4 className="mt-5 text-xl font-semibold text-[#102039]">
                      Business Direction
                    </h4>
                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      Directs client relationships, business decisions, project
                      scope and delivery accountability.
                    </p>
                  </div>
                </Reveal>

                <Reveal delay={0.17}>
                  <div className="h-full rounded-3xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl">
                    <span className="font-mono text-xs text-blue-700">
                      02 / CTO
                    </span>
                    <h4 className="mt-5 text-xl font-semibold text-[#102039]">
                      Technical Direction
                    </h4>
                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      Directs architecture, engineering standards, technology
                      selection and technical quality.
                    </p>
                  </div>
                </Reveal>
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
              <Reveal key={item.number} delay={index * 0.08}>
                <article className="h-full rounded-3xl border border-slate-200 bg-[#F8FAFD] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-[0_25px_60px_-35px_rgba(37,99,235,0.4)] sm:p-10">
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-mono text-xs tracking-widest text-blue-700">
                      {item.number}
                    </span>
                    <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 font-mono text-[9px] uppercase tracking-widest text-blue-700">
                      {item.label}
                    </span>
                  </div>

                  <h3 className="mt-9 text-3xl font-semibold tracking-tight text-[#102039]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {item.description}
                  </p>

                  <div className="my-8 h-px bg-slate-200" />

                  <ul className="space-y-5">
                    {item.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-sm leading-7 text-slate-700"
                      >
                        <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-700">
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
        <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-blue-500/15 blur-[130px]" />

        <div className="container-grid relative">
          <Reveal className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.23em] text-blue-300">
              Our Approach
            </p>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
              A disciplined process.
              <span className="block text-blue-300">
                Clear at every stage.
              </span>
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300">
              Good engineering is not only about writing code. It is about
              making the right decisions, communicating clearly and taking
              responsibility for the complete delivery process.
            </p>
          </Reveal>

          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {workflow.map((item, index) => (
              <Reveal key={item.number} delay={index * 0.07}>
                <article className="group h-full rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:bg-white/[0.07]">
                  <span className="font-mono text-sm text-blue-300">
                    {item.number}
                  </span>
                  <div className="my-7 h-px w-10 bg-blue-400 transition-all duration-300 group-hover:w-20" />
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-slate-400">
                    {item.text}
                  </p>
                </article>
              </Reveal>
            ))}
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

          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {principles.map((item, index) => (
              <Reveal key={item.number} delay={(index % 2) * 0.08}>
                <article className="group h-full rounded-3xl border border-slate-200 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-[0_25px_60px_-35px_rgba(37,99,235,0.3)] sm:p-9">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs tracking-widest text-blue-700">
                      PRINCIPLE / {item.number}
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition-all group-hover:bg-blue-600 group-hover:text-white">
                      <CheckIcon />
                    </span>
                  </div>

                  <h3 className="mt-8 text-xl font-semibold text-[#102039] sm:text-2xl">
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
        <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-blue-500/15 blur-[130px]" />

        <div className="container-grid relative">
          <SectionHeading
            tone="dark"
            eyebrow="Our Commitments"
            title="What you can expect from us."
            description="Professional standards that guide every client relationship and project engagement."
          />

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {commitments.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.06}>
                <article className="h-full rounded-2xl border border-white/10 bg-white/[0.045] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-300/40 hover:bg-white/[0.08]">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-300/20 bg-blue-400/10 text-blue-300">
                    <CheckIcon />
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
      <section className="relative overflow-hidden bg-white py-20 lg:py-28">
        <div className="container-grid">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-[#08172D] via-[#102A4B] to-[#123B67] px-8 py-14 text-white shadow-[0_30px_80px_-30px_rgba(8,23,46,0.45)] sm:px-14 sm:py-20">
              <div className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full bg-blue-400/20 blur-[110px]" />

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
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-4 rounded-full bg-blue-600 px-8 py-5 text-sm font-semibold text-white shadow-lg shadow-blue-950/30 transition-all hover:-translate-y-1 hover:bg-blue-500"
                  >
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