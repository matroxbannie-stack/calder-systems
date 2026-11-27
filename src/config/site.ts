export const siteConfig = {
  name: "CALDER SYSTEMS",
  legalDescriptor: "Calder Systems — Independent Software Engineering",
  ceoName: "Alexander Calder",
  ceoTitle: "Founder & Chief Executive Officer",
  tagline:
    "Precision software systems architected and delivered under direct CEO leadership.",
  email: "founder@caldersystems.io",
  coverage: "North America · Europe · MENA · APAC",
  coverageNote: "Async-first with overlapping sprint hours",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  nav: [
    { label: "Capabilities", href: "/services" },
    { label: "Industries", href: "/industries" },
    { label: "Work", href: "/work" },
    { label: "Process", href: "/process" },
    { label: "About", href: "/about" },
  ],
  coreStack: [
    "Next.js",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "AWS & Vercel",
    "Applied AI",
  ],
} as const;

export type SiteConfig = typeof siteConfig;