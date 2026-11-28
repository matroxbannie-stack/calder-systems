"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

type IconKey =
  | "code"
  | "db"
  | "cloud"
  | "spark"
  | "grid"
  | "globe"
  | "mail"
  | "shield"
  | "route"
  | "layers"
  | "user"
  | "clock"
  | "doc"
  | "bolt"
  | "check"
  | "building"
  | "heart"
  | "truck"
  | "coin";

const icons: Record<IconKey, ReactNode> = {
  code: <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />,
  db: (
    <>
      <ellipse cx="12" cy="6" rx="7" ry="3" />
      <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
    </>
  ),
  cloud: <path d="M7 18a4 4 0 010-8 5.5 5.5 0 0110.5 1.5A3.5 3.5 0 0117 18z" />,
  spark: (
    <>
      <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />
      <path d="M19 16l.7 1.8 1.8.7-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7z" />
    </>
  ),
  grid: (
    <>
      <rect x="4" y="4" width="7" height="7" rx="1.5" />
      <rect x="13" y="4" width="7" height="7" rx="1.5" />
      <rect x="4" y="13" width="7" height="7" rx="1.5" />
      <rect x="13" y="13" width="7" height="7" rx="1.5" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6z" />
      <path d="M8.5 12l2.5 2.5L16 9.5" />
    </>
  ),
  route: (
    <>
      <circle cx="6" cy="18" r="2.5" />
      <circle cx="18" cy="6" r="2.5" />
      <path d="M8.5 18H15a3 3 0 000-6H9a3 3 0 010-6h6.5" />
    </>
  ),
  layers: (
    <>
      <path d="M12 3l9 5-9 5-9-5z" />
      <path d="M3 13l9 5 9-5" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  doc: (
    <>
      <path d="M7 3h7l4 4v14H7z" />
      <path d="M14 3v4h4M10 12h5M10 16h5" />
    </>
  ),
  bolt: <path d="M13 3L5 13.5h6L10 21l8-10.5h-6z" />,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  building: (
    <>
      <path d="M4 21V8l8-5 8 5v13" />
      <path d="M9 21v-6h6v6" />
    </>
  ),
  heart: (
    <path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z" />
  ),
  truck: (
    <>
      <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7" />
      <circle cx="7" cy="17.5" r="1.8" />
      <circle cx="17" cy="17.5" r="1.8" />
    </>
  ),
  coin: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7v10M9.5 9.5c0-1 1.1-1.8 2.5-1.8s2.5.8 2.5 1.8-1 1.5-2.5 2-2.5 1-2.5 2 1.1 1.8 2.5 1.8 2.5-.8 2.5-1.8" />
    </>
  ),
};

export type HeroVariant =
  | "home"
  | "services"
  | "industries"
  | "work"
  | "about"
  | "process"
  | "contact";

type NodeDef = { label: string; icon: IconKey };

const variants: Record<HeroVariant, { center: IconKey; nodes: NodeDef[] }> = {
  home: {
    center: "layers",
    nodes: [
      { label: "Architecture", icon: "grid" },
      { label: "Engineering", icon: "code" },
      { label: "Data", icon: "db" },
      { label: "Cloud", icon: "cloud" },
      { label: "Applied AI", icon: "spark" },
    ],
  },
  services: {
    center: "layers",
    nodes: [
      { label: "Web", icon: "globe" },
      { label: "APIs", icon: "code" },
      { label: "Data", icon: "db" },
      { label: "Cloud", icon: "cloud" },
      { label: "AI", icon: "spark" },
    ],
  },
  industries: {
    center: "globe",
    nodes: [
      { label: "SaaS", icon: "cloud" },
      { label: "Health", icon: "heart" },
      { label: "Logistics", icon: "truck" },
      { label: "Property", icon: "building" },
      { label: "Finance", icon: "coin" },
    ],
  },
  work: {
    center: "layers",
    nodes: [
      { label: "Scope", icon: "doc" },
      { label: "Build", icon: "code" },
      { label: "Launch", icon: "bolt" },
      { label: "Review", icon: "check" },
      { label: "Hand-over", icon: "shield" },
    ],
  },
  about: {
    center: "user",
    nodes: [
      { label: "Ownership", icon: "shield" },
      { label: "Clarity", icon: "doc" },
      { label: "Quality", icon: "check" },
      { label: "Speed", icon: "bolt" },
      { label: "Trust", icon: "heart" },
    ],
  },
  process: {
    center: "route",
    nodes: [
      { label: "Discover", icon: "globe" },
      { label: "Scope", icon: "doc" },
      { label: "Build", icon: "code" },
      { label: "Launch", icon: "bolt" },
      { label: "Support", icon: "shield" },
    ],
  },
  contact: {
    center: "mail",
    nodes: [
      { label: "Brief", icon: "doc" },
      { label: "NDA", icon: "shield" },
      { label: "Review", icon: "user" },
      { label: "Reply", icon: "clock" },
      { label: "Call", icon: "spark" },
    ],
  },
};

const positions = [
  { x: 50, y: 9 },
  { x: 91, y: 31 },
  { x: 83, y: 74 },
  { x: 34, y: 90 },
  { x: 9, y: 48 },
];

function Svg({ children, size = 24 }: { children: ReactNode; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export default function HeroVisual({ variant }: { variant: HeroVariant }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const data = variants[variant];

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const x = (e.clientX / window.innerWidth - 0.5) * 2;
        const y = (e.clientY / window.innerHeight - 0.5) * 2;
        el.style.setProperty("--px", x.toFixed(3));
        el.style.setProperty("--py", y.toFixed(3));
      });
    };

    window.addEventListener("mousemove", onMove);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  const rootStyle = { "--px": 0, "--py": 0 } as CSSProperties;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      style={rootStyle}
      className="pointer-events-none absolute right-10 top-1/2 hidden h-[440px] w-[440px] -translate-y-1/2 select-none xl:block"
    >
      <style>{`
        @keyframes hvSpin { to { transform: rotate(360deg); } }
        @keyframes hvSpinRev { to { transform: rotate(-360deg); } }
        @keyframes hvPulse {
          0% { transform: scale(0.6); opacity: 0.55; }
          100% { transform: scale(2.8); opacity: 0; }
        }
        @keyframes hvFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-9px); }
        }
        @keyframes hvDash { to { stroke-dashoffset: -20; } }
        @keyframes hvGlow {
          0%, 100% { box-shadow: 0 0 40px -6px rgba(37,99,235,0.8); }
          50% { box-shadow: 0 0 70px -4px rgba(45,212,191,0.8); }
        }
        .hv-ring { transform-origin: 240px 240px; transform-box: view-box; }
        .hv-spin-a { animation: hvSpin 40s linear infinite; }
        .hv-spin-b { animation: hvSpinRev 60s linear infinite; }
        .hv-spin-c { animation: hvSpin 90s linear infinite; }
        .hv-pulse {
          transform-origin: 240px 240px;
          transform-box: view-box;
          animation: hvPulse 4.5s ease-out infinite;
        }
        .hv-dash { animation: hvDash 1.8s linear infinite; }
        .hv-float { animation: hvFloat 6s ease-in-out infinite; }
        .hv-glow { animation: hvGlow 4s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .hv-spin-a, .hv-spin-b, .hv-spin-c, .hv-pulse, .hv-dash,
          .hv-float, .hv-glow { animation: none; }
        }
      `}</style>

      {/* Back layer: rings, pulses and data lines */}
      <div
        className="absolute inset-0 transition-transform duration-300 ease-out"
        style={{
          transform:
            "translate3d(calc(var(--px) * 10px), calc(var(--py) * 10px), 0)",
        }}
      >
        <svg viewBox="0 0 480 480" className="h-full w-full" fill="none">
          <defs>
            <linearGradient id="hvLine" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="100%" stopColor="#2DD4BF" />
            </linearGradient>
            <radialGradient id="hvCore" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#2563EB" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
            </radialGradient>
          </defs>

          <circle cx="240" cy="240" r="150" fill="url(#hvCore)" />

          <circle
            className="hv-pulse"
            cx="240"
            cy="240"
            r="60"
            stroke="#60A5FA"
            strokeWidth="1.5"
          />
          <circle
            className="hv-pulse"
            style={{ animationDelay: "2.2s" }}
            cx="240"
            cy="240"
            r="60"
            stroke="#2DD4BF"
            strokeWidth="1.5"
          />

          <g className="hv-ring hv-spin-a">
            <circle
              cx="240"
              cy="240"
              r="100"
              stroke="rgba(230,236,248,0.22)"
              strokeDasharray="3 9"
            />
            <circle cx="340" cy="240" r="4.5" fill="#60A5FA" />
          </g>
          <g className="hv-ring hv-spin-b">
            <circle
              cx="240"
              cy="240"
              r="160"
              stroke="rgba(96,165,250,0.22)"
            />
            <circle cx="240" cy="80" r="4" fill="#2DD4BF" />
            <circle cx="400" cy="240" r="2.5" fill="#60A5FA" />
          </g>
          <g className="hv-ring hv-spin-c">
            <circle
              cx="240"
              cy="240"
              r="215"
              stroke="rgba(230,236,248,0.14)"
              strokeDasharray="2 12"
            />
            <circle cx="25" cy="240" r="3.5" fill="#60A5FA" />
          </g>

          {positions.map((p) => (
            <line
              key={`${p.x}-${p.y}`}
              className="hv-dash"
              x1="240"
              y1="240"
              x2={(p.x / 100) * 480}
              y2={(p.y / 100) * 480}
              stroke="url(#hvLine)"
              strokeOpacity="0.55"
              strokeWidth="1.2"
              strokeDasharray="4 6"
            />
          ))}
        </svg>
      </div>

      {/* Front layer: center badge and icon nodes */}
      <div
        className="absolute inset-0 transition-transform duration-300 ease-out"
        style={{
          transform:
            "translate3d(calc(var(--px) * -18px), calc(var(--py) * -18px), 0)",
        }}
      >
        {/* Center badge (hover glow) */}
        <div className="group pointer-events-auto absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer">
          <div className="pointer-events-none absolute -inset-6 rounded-[2.5rem] bg-linear-to-br from-[#60A5FA] to-[#2DD4BF] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-70" />
          <div className="hv-glow relative flex h-24 w-24 items-center justify-center rounded-3xl border border-white/20 bg-linear-to-br from-[#2563EB] to-[#2DD4BF] text-white transition-transform duration-500 group-hover:scale-110 group-hover:border-white/60">
            <Svg size={42}>{icons[data.center]}</Svg>
          </div>
        </div>

        {data.nodes.map((node, i) => (
          <div
            key={node.label}
            className="absolute"
            style={{
              left: `${positions[i].x}%`,
              top: `${positions[i].y}%`,
              transform: "translate(-50%, -50%)",
            }}
          >
            <div
              className="hv-float"
              style={{
                animationDelay: `${i * 0.9}s`,
                animationDuration: `${5 + i * 0.7}s`,
              }}
            >
              <div className="group pointer-events-auto relative flex cursor-pointer flex-col items-center gap-2">
                <div className="pointer-events-none absolute left-1/2 top-7 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#60A5FA]/60 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />
                <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-[#60A5FA] shadow-[0_0_30px_-6px_rgba(96,165,250,0.6)] backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-[#60A5FA]/80 group-hover:bg-white/20 group-hover:text-[#2DD4BF] group-hover:shadow-[0_0_46px_2px_rgba(96,165,250,0.95)]">
                  <Svg>{icons[node.icon]}</Svg>
                </span>
                <span className="relative rounded-full border border-white/10 bg-midnight/70 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-cream/70 transition-all duration-300 group-hover:border-[#60A5FA]/70 group-hover:text-white group-hover:shadow-[0_0_22px_-2px_rgba(96,165,250,0.9)]">
                  {node.label}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}