import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

const groups = [
  {
    label: "Interface & product",
    note: "Fast, accessible front ends with a consistent design system.",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    label: "Backend & APIs",
    note: "Typed services with validated inputs and clear contracts.",
    items: ["Node.js", "REST APIs", "Zod", "Nodemailer", "Webhooks"],
  },
  {
    label: "Data & persistence",
    note: "Relational schemas and migrations planned up front.",
    items: ["PostgreSQL", "Prisma", "Neon", "Data modelling"],
  },
  {
    label: "Cloud & delivery",
    note: "Repeatable releases and clean environment management.",
    items: ["Vercel", "AWS", "GitHub", "CI/CD", "Observability"],
  },
  {
    label: "Applied AI",
    note: "Practical automation with evaluation and human review.",
    items: ["LLM APIs", "Document pipelines", "Evaluation", "Prompt design"],
  },
  {
    label: "Security",
    note: "Access control and data handling matched to your context.",
    items: ["Authentication", "Audit logs", "Encryption", "Secrets management"],
  },
];

const svgProps = {
  viewBox: "0 0 48 48",
  className: "h-12 w-12",
  xmlns: "http://www.w3.org/2000/svg",
  "aria-hidden": true,
} as const;

const iconTiles = [
  {
    name: "HTML5",
    icon: (
      <svg {...svgProps}>
        <path d="M6 4l3.6 38L24 46l14.4-4L42 4z" fill="#E34F26" />
        <path d="M24 8v34.8l11.6-3.2L38.4 8z" fill="#EF652A" />
        <text
          x="24"
          y="31"
          textAnchor="middle"
          fontSize="18"
          fontWeight="700"
          fill="#fff"
          fontFamily="Arial, sans-serif"
        >
          5
        </text>
      </svg>
    ),
  },
  {
    name: "CSS3",
    icon: (
      <svg {...svgProps}>
        <path d="M6 4l3.6 38L24 46l14.4-4L42 4z" fill="#1572B6" />
        <path d="M24 8v34.8l11.6-3.2L38.4 8z" fill="#33A9DC" />
        <text
          x="24"
          y="31"
          textAnchor="middle"
          fontSize="18"
          fontWeight="700"
          fill="#fff"
          fontFamily="Arial, sans-serif"
        >
          3
        </text>
      </svg>
    ),
  },
  {
    name: "JavaScript",
    icon: (
      <svg {...svgProps}>
        <rect x="4" y="4" width="40" height="40" rx="6" fill="#F7DF1E" />
        <text
          x="40"
          y="40"
          textAnchor="end"
          fontSize="19"
          fontWeight="800"
          fill="#111827"
          fontFamily="Arial, sans-serif"
        >
          JS
        </text>
      </svg>
    ),
  },
  {
    name: "TypeScript",
    icon: (
      <svg {...svgProps}>
        <rect x="4" y="4" width="40" height="40" rx="6" fill="#3178C6" />
        <text
          x="40"
          y="40"
          textAnchor="end"
          fontSize="19"
          fontWeight="800"
          fill="#fff"
          fontFamily="Arial, sans-serif"
        >
          TS
        </text>
      </svg>
    ),
  },
  {
    name: "React",
    icon: (
      <svg {...svgProps}>
        <g fill="none" stroke="#61DAFB" strokeWidth="2.2">
          <ellipse cx="24" cy="24" rx="20" ry="8" />
          <ellipse
            cx="24"
            cy="24"
            rx="20"
            ry="8"
            transform="rotate(60 24 24)"
          />
          <ellipse
            cx="24"
            cy="24"
            rx="20"
            ry="8"
            transform="rotate(120 24 24)"
          />
        </g>
        <circle cx="24" cy="24" r="3.4" fill="#61DAFB" />
      </svg>
    ),
  },
  {
    name: "Next.js",
    icon: (
      <svg {...svgProps}>
        <circle cx="24" cy="24" r="20" fill="#0B1426" />
        <text
          x="24"
          y="31"
          textAnchor="middle"
          fontSize="22"
          fontWeight="700"
          fill="#fff"
          fontFamily="Arial, sans-serif"
        >
          N
        </text>
      </svg>
    ),
  },
  {
    name: "Node.js",
    icon: (
      <svg {...svgProps}>
        <polygon
          points="24,3 42,13.5 42,34.5 24,45 6,34.5 6,13.5"
          fill="#3C873A"
        />
        <text
          x="24"
          y="28"
          textAnchor="middle"
          fontSize="11"
          fontWeight="700"
          fill="#fff"
          fontFamily="Arial, sans-serif"
        >
          node
        </text>
      </svg>
    ),
  },
  {
    name: "PostgreSQL",
    icon: (
      <svg {...svgProps}>
        <path
          d="M8 11v26c0 3.6 7.2 6.5 16 6.5S40 40.6 40 37V11z"
          fill="#336791"
        />
        <ellipse cx="24" cy="11" rx="16" ry="6.5" fill="#5B8DB8" />
        <path
          d="M8 20.5c0 3.6 7.2 6.5 16 6.5s16-2.9 16-6.5M8 29c0 3.6 7.2 6.5 16 6.5s16-2.9 16-6.5"
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.45"
          strokeWidth="1.8"
        />
      </svg>
    ),
  },
  {
    name: "Tailwind CSS",
    icon: (
      <svg {...svgProps}>
        <path
          d="M12 18c2-5 5-7.5 9-7.5 6 0 6.7 4.5 10 5.2 2.6.5 4.9-.7 7-3.7-2 5-5 7.5-9 7.5-6 0-6.7-4.5-10-5.2-2.6-.5-4.9.7-7 3.7z"
          fill="#38BDF8"
        />
        <path
          d="M5 31c2-5 5-7.5 9-7.5 6 0 6.7 4.5 10 5.2 2.6.5 4.9-.7 7-3.7-2 5-5 7.5-9 7.5-6 0-6.7-4.5-10-5.2-2.6-.5-4.9.7-7 3.7z"
          fill="#38BDF8"
          transform="translate(7 0)"
        />
      </svg>
    ),
  },
  {
    name: "Vercel",
    icon: (
      <svg {...svgProps}>
        <polygon points="24,8 43,40 5,40" fill="#0B1426" />
      </svg>
    ),
  },
];

export default function Technology() {
  return (
    <section className="relative overflow-hidden border-b border-taupe bg-white py-20 lg:py-28">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-50" />
      <div className="pointer-events-none absolute -left-24 top-24 h-80 w-80 rounded-full bg-terracotta/10 blur-[110px]" />
      <div className="pointer-events-none absolute -right-24 bottom-24 h-80 w-80 rounded-full bg-sage/10 blur-[110px]" />

      <div className="container-grid relative">
        <SectionHeading
          eyebrow="Technology"
          title="A deliberate stack, chosen for the long term."
          description="We favour mature, well-supported tools over trends, so what we build stays easy to run, hand over and extend."
        />

        {/* Icon grid */}
        <div className="perspective mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {iconTiles.map((tile, index) => (
            <Reveal key={tile.name} delay={index * 0.04}>
              <div className="group flex flex-col items-center gap-4 rounded-2xl border border-taupe bg-white px-4 py-8 shadow-sm transition-all duration-300 hover:border-terracotta/50 hover:shadow-[0_24px_50px_-20px_rgba(37,99,235,0.45)] hover:[transform:perspective(700px)_rotateX(6deg)_rotateY(-6deg)_translateY(-6px)]">
                <div className="transition-transform duration-300 group-hover:scale-110">
                  {tile.icon}
                </div>
                <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-charcoal">
                  {tile.name}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Groups */}
        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {groups.map((group, index) => (
            <Reveal key={group.label} delay={index * 0.05}>
              <div className="group h-full rounded-2xl border border-taupe bg-alabaster p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-terracotta/40 hover:bg-white hover:shadow-[0_24px_50px_-24px_rgba(37,99,235,0.4)]">
                <p className="font-mono text-xs text-terracotta">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 text-xl font-semibold text-charcoal">
                  {group.label}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {group.note}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-taupe bg-white px-3 py-1.5 font-mono text-xs text-charcoal transition-colors duration-300 group-hover:border-terracotta/30 group-hover:text-terracotta"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}