import Link from "next/link";
import { siteConfig } from "@/config/site";

const linkClass =
  "group inline-flex items-center gap-1 text-cream/75 transition-colors hover:text-white";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-linear-to-b from-midnight via-[#0A1530] to-midnight text-cream">
      <div className="bg-grid-dark pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-terracotta/30 blur-[140px]" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-sage/30 blur-[140px]" />
      <div className="hairline absolute inset-x-0 top-0" />

      <div className="container-grid relative py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-xl font-semibold tracking-[0.22em] text-white">
              {siteConfig.name}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/70">
              {siteConfig.tagline}
            </p>
            <p className="mt-4 font-mono text-xs text-cream/50">
              {siteConfig.coverage}
            </p>
            <Link
              href="/contact"
              className="group mt-6 inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-3 text-sm font-medium text-white shadow-[0_10px_30px_-8px_rgba(37,99,235,0.7)] transition-all hover:-translate-y-0.5 hover:bg-terracotta-dark"
            >
              Initiate a Project
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                &rarr;
              </span>
            </Link>
          </div>

          <div className="lg:col-span-2">
            <p className="eyebrow !text-cream/50">Navigate</p>
            <ul className="mt-5 space-y-3 text-sm">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                    <span
                      aria-hidden="true"
                      className="-translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                    >
                      &rarr;
                    </span>
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/contact" className={linkClass}>
                  Initiate a Project
                  <span
                    aria-hidden="true"
                    className="-translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                  >
                    &rarr;
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow !text-cream/50">Core Stack</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {siteConfig.coreStack.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-xs text-cream/80 backdrop-blur transition-colors hover:border-terracotta/50 hover:text-white"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow !text-cream/50">CEO Desk</p>
            <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#60A5FA]">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="M3 7l9 6 9-6" />
                </svg>
              </span>
              <a
                href={`mailto:${siteConfig.email}`}
                className="mt-4 block break-all text-sm text-cream/90 transition-colors hover:text-white"
              >
                {siteConfig.email}
              </a>
              <p className="mt-3 text-sm leading-relaxed text-cream/60">
                Every inquiry is read by the {siteConfig.ceoTitle} personally
                and answered within 24 hours.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-cream/60 md:flex-row md:items-center md:justify-between">
          <p>
            &copy; {year} {siteConfig.legalDescriptor}. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-6">
            <Link
              href="/privacy"
              className="transition-colors hover:text-white"
            >
              Privacy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              Terms
            </Link>
            <Link href="/admin" className="transition-colors hover:text-white">
              CEO Console
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}