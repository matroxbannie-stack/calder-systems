"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { siteConfig } from "@/config/site";

const EASE = [0.22, 1, 0.36, 1] as const;
const THEME_KEY = "calder-theme";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [night, setNight] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.3,
  });

  useEffect(() => {
    setNight(document.documentElement.classList.contains("night"));
    setMounted(true);
  }, []);

  function toggleTheme() {
    const next = !night;
    setNight(next);
    document.documentElement.classList.toggle("night", next);
    try {
      localStorage.setItem(THEME_KEY, next ? "night" : "day");
    } catch (e) {
      // storage blocked: theme still changes for this visit
    }
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-xl transition-all duration-300 ${
        scrolled
          ? "border-taupe bg-white/80 shadow-[0_8px_30px_-12px_rgba(11,20,38,0.18)]"
          : "border-transparent bg-alabaster/70"
      }`}
    >
      <div className="container-grid flex h-[72px] items-center justify-between">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="group flex items-center gap-3"
          aria-label={`${siteConfig.name} home`}
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-terracotta to-sage text-base font-bold text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.7)] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
            C
          </span>
          <span className="text-lg font-semibold tracking-[0.18em] text-charcoal">
            {siteConfig.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {siteConfig.nav.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                  active ? "text-terracotta" : "text-muted hover:text-charcoal"
                }`}
              >
                {item.label}
                <span
                  className={`absolute inset-x-4 -bottom-0.5 h-[2px] origin-left rounded-full bg-linear-to-r from-terracotta to-sage transition-transform duration-300 ${
                    active
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              mounted && night ? "Switch to day mode" : "Switch to night mode"
            }
            title={mounted && night ? "Day mode" : "Night mode"}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-taupe bg-white/70 text-charcoal transition-colors hover:border-terracotta"
          >
            {mounted && night ? (
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
              </svg>
            ) : (
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>

          <Link
            href="/contact"
            className="group hidden items-center gap-2 rounded-full bg-terracotta px-6 py-2.5 text-sm font-semibold text-white shadow-[0_0_32px_-8px_rgba(37,99,235,0.8)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-terracotta-dark hover:shadow-[0_0_44px_-6px_rgba(37,99,235,1)] sm:inline-flex"
          >
            Initiate a Project
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              &rarr;
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-xl border border-taupe bg-white/70 transition-colors hover:border-terracotta lg:hidden"
          >
            <span
              className={`block h-0.5 w-5 rounded bg-charcoal transition-transform duration-300 ${
                open ? "translate-y-[8px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-5 rounded bg-charcoal transition-opacity duration-300 ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-5 rounded bg-charcoal transition-transform duration-300 ${
                open ? "-translate-y-[8px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Scroll progress line */}
      <motion.div
        style={{ scaleX: progress }}
        className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-linear-to-r from-terracotta to-sage"
      />

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="absolute inset-x-0 top-[72px] h-[calc(100vh-72px)] overflow-y-auto border-t border-taupe bg-alabaster/95 backdrop-blur-xl lg:hidden"
          >
            <nav
              className="container-grid flex flex-col py-6"
              aria-label="Mobile"
            >
              {siteConfig.nav.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, ease: EASE, delay: 0.05 * i }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-between border-b border-taupe py-5 text-2xl font-semibold ${
                      isActive(item.href) ? "text-terracotta" : "text-charcoal"
                    }`}
                  >
                    {item.label}
                    <span className="text-lg text-muted">&rarr;</span>
                  </Link>
                </motion.div>
              ))}
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="mt-8 rounded-full bg-terracotta px-5 py-4 text-center text-sm font-semibold text-white shadow-[0_0_32px_-8px_rgba(37,99,235,0.8)] hover:bg-terracotta-dark"
              >
                Initiate a Project
              </Link>
              <p className="mt-8 text-xs text-muted">{siteConfig.email}</p>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}