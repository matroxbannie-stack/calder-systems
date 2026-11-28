import Link from "next/link";
import Reveal from "@/components/Reveal";
import HeroVisual from "@/components/HeroVisual";
import { siteConfig } from "@/config/site";

const standards = [
  { value: "< 24 hrs", label: "Inquiry response" },
  { value: "Weekly", label: "Working builds" },
  { value: "95+", label: "Lighthouse target" },
  { value: "< 300 ms", label: "API latency target (p95)" },
];

const codeLines = [
  { n: "01", text: "const project = {", color: "text-cream/90" },
  { n: "02", text: '  lead: "Founder & CEO",', color: "text-[#7DD3FC]" },
  { n: "03", text: '  stack: ["Next.js", "Node", "PostgreSQL"],', color: "text-[#7DD3FC]" },
  { n: "04", text: '  cadence: "weekly working builds",', color: "text-[#7DD3FC]" },
  { n: "05", text: '  status: "in production",', color: "text-[#5EEAD4]" },
  { n: "06", text: "};", color: "text-cream/90" },
  { n: "07", text: "", color: "" },
  { n: "08", text: "await deploy(project);", color: "text-[#93C5FD]" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-midnight text-cream">
      {/* Background layers */}
      <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-70" />
      <div className="pointer-events-none absolute -left-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-terracotta/30 blur-[140px]" />
      <div className="pointer-events-none absolute -right-32 top-20 h-[30rem] w-[30rem] rounded-full bg-sage/25 blur-[140px]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-midnight to-transparent" />

      <div className="container-grid relative z-10 pb-20 pt-20 md:pb-28 md:pt-32">
        <div className="relative">
          <HeroVisual variant="home" />

          <div className="grid items-center gap-16 lg:grid-cols-12">
            {/* Left: text */}
            <div className="lg:col-span-7 xl:max-w-[640px]">
              <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full border border-cream/15 bg-white/5 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.16em] text-cream/80 backdrop-blur">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sage opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-sage" />
                  </span>
                  {siteConfig.ceoTitle} led engineering
                </span>
              </Reveal>

              <Reveal delay={0.08}>
                <h1 className="mt-8 text-5xl font-semibold leading-[1.05] tracking-tight text-white md:text-6xl lg:text-7xl">
                  Software your business can{" "}
                  <span className="bg-linear-to-r from-[#60A5FA] to-[#2DD4BF] bg-clip-text text-transparent">
                    depend on.
                  </span>
                </h1>
              </Reveal>

              <Reveal delay={0.16}>
                <p className="mt-8 max-w-xl text-lg leading-relaxed text-cream/75 md:text-xl">
                  We design and build web platforms, APIs and data systems, with
                  one accountable leader from the first call to production.
                </p>
              </Reveal>

              <Reveal delay={0.24}>
                <div className="mt-10 flex flex-wrap gap-4">
                  <Link
                    href="/contact"
                    className="group relative inline-flex items-center gap-2 rounded-full bg-terracotta px-8 py-4 font-semibold text-white shadow-[0_0_40px_-8px_rgba(37,99,235,0.8)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-terracotta-dark hover:shadow-[0_0_56px_-6px_rgba(37,99,235,1)]"
                  >
                    Discuss Your Project
                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      &rarr;
                    </span>
                  </Link>
                  <Link
                    href="/work"
                    className="inline-flex items-center rounded-full border border-cream/25 bg-white/5 px-8 py-4 font-semibold text-cream backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-cream/50 hover:bg-white/10"
                  >
                    View Our Work
                  </Link>
                </div>
              </Reveal>
            </div>

            {/* Right: 3D glass terminal (hidden on xl, where HeroVisual is shown) */}
            <Reveal delay={0.3} className="lg:col-span-5 xl:hidden">
              <div className="perspective">
                <div
                  className="animate-float"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <div
                    className="overflow-hidden rounded-2xl border border-white/15 bg-white/[0.06] shadow-[0_30px_80px_-20px_rgba(37,99,235,0.55)] backdrop-blur-xl transition-transform duration-500 hover:[transform:rotateY(0deg)_rotateX(0deg)]"
                    style={{ transform: "rotateY(-10deg) rotateX(5deg)" }}
                  >
                    <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
                      <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
                      <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
                      <span className="h-3 w-3 rounded-full bg-[#28C840]" />
                      <span className="ml-3 font-mono text-xs text-cream/50">
                        project.ts
                      </span>
                    </div>
                    <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-7">
                      {codeLines.map((line) => (
                        <div key={line.n} className="flex gap-4">
                          <span className="select-none text-cream/25">
                            {line.n}
                          </span>
                          <code className={line.color}>{line.text || " "}</code>
                        </div>
                      ))}
                    </pre>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Stats */}
        <Reveal delay={0.4}>
          <dl className="mt-24 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 lg:grid-cols-4">
            {standards.map((item) => (
              <div
                key={item.label}
                className="flex flex-col bg-midnight/80 p-6 backdrop-blur transition-colors duration-300 hover:bg-pine"
              >
                <dd className="text-3xl font-semibold text-white md:text-4xl">
                  {item.value}
                </dd>
                <dt className="mt-2 text-sm text-cream/60">{item.label}</dt>
              </div>
            ))}
          </dl>
          <p className="mt-8 text-sm text-cream/50">
            {siteConfig.coverage} &nbsp;/&nbsp; {siteConfig.coverageNote}
          </p>
        </Reveal>
      </div>
    </section>
  );
}