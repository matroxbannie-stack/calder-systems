import Link from "next/link";
import { siteConfig } from "@/config/site";

const columns = [
  {
    title: "Expertise",
    links: [
      { label: "Capabilities", href: "/services" },
      { label: "Industries", href: "/industries" },
      { label: "Selected Work", href: "/work" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Engagement Process", href: "/process" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
];

const glowText =
  "transition-all duration-300 hover:text-white hover:[text-shadow:0_0_14px_rgba(96,165,250,0.95)]";

export default function Footer() {
  const year = new Date().getFullYear();
  const regions = siteConfig.coverage
    .split(/\s*[·•|,]\s*/)
    .filter((r) => r.trim().length > 0);

  return (
    <footer className="relative overflow-hidden bg-midnight text-cream">
      <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-terracotta/25 blur-[150px]" />
      <div className="pointer-events-none absolute -right-32 bottom-20 h-96 w-96 rounded-full bg-sage/20 blur-[150px]" />
      <div className="hairline absolute inset-x-0 top-0" />

      <div className="container-grid relative pt-20">
        {/* Statement + direct contact */}
        <div className="grid items-end gap-10 border-b border-white/10 pb-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow !text-cream/50">{siteConfig.name}</p>
            <h2 className="mt-4 text-3xl font-semibold leading-[1.1] text-white md:text-5xl">
              Software engineered with precision,{" "}
              <span className="bg-linear-to-r from-[#60A5FA] to-[#2DD4BF] bg-clip-text text-transparent">
                led by one accountable founder.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:justify-self-end">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cream/45">
              Direct line to the {siteConfig.ceoTitle}
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className={`group mt-3 inline-flex items-center gap-3 break-all text-xl font-medium text-white md:text-2xl ${glowText}`}
            >
              {siteConfig.email}
              <span
                aria-hidden="true"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 text-sm transition-all duration-300 group-hover:translate-x-1 group-hover:border-[#60A5FA] group-hover:bg-[#60A5FA]/10 group-hover:shadow-[0_0_18px_rgba(96,165,250,0.6)]"
              >
                &rarr;
              </span>
            </a>
            <div className="mt-6">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-terracotta px-7 py-3.5 text-sm font-medium text-white shadow-[0_10px_30px_-8px_rgba(37,99,235,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-terracotta-dark hover:shadow-[0_0_32px_rgba(96,165,250,0.75)]"
              >
                Initiate a Project
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  &rarr;
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* Brand + link columns */}
        <div className="grid gap-12 py-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-lg font-semibold tracking-[0.22em] text-white">
              {siteConfig.name}
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/65">
              {siteConfig.tagline}
            </p>
            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-cream/45">
              Coverage
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {regions.map((region) => (
                <li
                  key={region}
                  className="cursor-default rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-cream/80 transition-all duration-300 hover:border-[#60A5FA]/70 hover:bg-[#60A5FA]/10 hover:text-white hover:shadow-[0_0_16px_rgba(96,165,250,0.55)]"
                >
                  {region}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8 lg:pl-10">
            {columns.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cream/45">
                  {col.title}
                </p>
                <ul className="mt-5 space-y-2">
                  {col.links.map((item, i) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={`group flex items-baseline gap-3 py-1.5 text-sm text-cream/70 ${glowText}`}
                      >
                        <span className="font-mono text-[10px] text-cream/30 transition-colors duration-300 group-hover:text-[#60A5FA]">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="relative">
                          {item.label}
                          <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-linear-to-r from-[#60A5FA] to-[#2DD4BF] shadow-[0_0_8px_rgba(96,165,250,0.9)] transition-all duration-300 group-hover:w-full" />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        {/* Technology strip */}
        <div className="flex flex-col gap-4 border-t border-white/10 pt-8 md:flex-row md:items-center">
          <p className="shrink-0 font-mono text-[11px] uppercase tracking-[0.2em] text-cream/45">
            Technology
          </p>
          <ul className="flex flex-wrap gap-2">
            {siteConfig.coreStack.map((item) => (
              <li
                key={item}
                className="group inline-flex cursor-default items-center gap-2 rounded-md border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-xs text-cream/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#2DD4BF]/70 hover:bg-[#2DD4BF]/10 hover:text-white hover:shadow-[0_0_22px_rgba(45,212,191,0.6)]"
              >
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#2DD4BF] shadow-[0_0_8px_#2DD4BF] transition-all duration-300 group-hover:scale-150 group-hover:shadow-[0_0_14px_#2DD4BF]"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 py-6 text-xs text-cream/55 md:flex-row md:items-center md:justify-between">
          <p>
            &copy; {year} {siteConfig.legalDescriptor}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/admin" className={glowText}>
              CEO Console
            </Link>
            <a
              href="#"
              className={`group inline-flex items-center gap-1 ${glowText}`}
            >
              Back to top
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:-translate-y-0.5"
              >
                &uarr;
              </span>
            </a>
          </div>
        </div>

        {/* Wordmark */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none pb-6 pt-2"
        >
          <p className="whitespace-nowrap bg-linear-to-b from-white/20 to-transparent bg-clip-text text-center text-[7vw] font-semibold uppercase leading-none tracking-[0.06em] text-transparent md:text-[5.2vw]">
            {siteConfig.name}
          </p>
        </div>
      </div>
    </footer>
  );
}