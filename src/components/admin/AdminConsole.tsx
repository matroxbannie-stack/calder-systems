"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type FormEvent,
} from "react";
import Link from "next/link";
import {
  AnimatePresence,
  MotionConfig,
  animate,
  motion,
  useReducedMotion,
} from "framer-motion";
import { INQUIRY_STATUSES } from "@/lib/validations/inquiry";

const EASE = [0.22, 1, 0.36, 1] as const;
const STORAGE_KEY = "calder-admin-key";

type Inquiry = {
  id: string;
  referenceId: string;
  fullName: string;
  workEmail: string;
  organization: string;
  engagementType: string;
  budgetRange: string;
  timeline: string;
  projectBrief: string;
  requiresNda: boolean;
  status: string;
  createdAt: string;
};

const formatLabel = (value: string) =>
  value
    .toLowerCase()
    .replace(/_/g, " ")
    .replace(/^\w/, (c) => c.toUpperCase());

const statusStyle: Record<string, string> = {
  NEW: "border-terracotta/40 bg-terracotta/10 text-terracotta",
  REVIEWING: "border-amber-300 bg-amber-50 text-amber-800",
  DISCOVERY_SCHEDULED: "border-sage/40 bg-sage/10 text-sage",
  PROPOSAL_SENT: "border-indigo-300 bg-indigo-50 text-indigo-800",
  ARCHIVED: "border-taupe bg-limestone text-muted",
};

const pad2 = (n: number) => String(n).padStart(2, "0");

const panel =
  "rounded-3xl border border-taupe bg-white shadow-[0_8px_30px_-12px_rgba(8,16,31,0.1)]";

const cardGlow =
  "group relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-[#60A5FA]/60 hover:shadow-[0_24px_55px_-16px_rgba(96,165,250,0.5)]";

const primaryButton =
  "rounded-full bg-terracotta text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-terracotta-dark hover:shadow-[0_0_60px_-4px_rgba(96,165,250,1)]";

const ghostButton =
  "rounded-full border border-taupe bg-white px-4 py-2 text-xs font-medium text-charcoal transition-all duration-300 hover:-translate-y-0.5 hover:border-[#60A5FA]/70 hover:shadow-[0_0_44px_-6px_rgba(96,165,250,0.8)] disabled:opacity-40";

function TopLine() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-linear-to-r from-transparent via-[#60A5FA] to-[#2DD4BF] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
    />
  );
}

function CountUp({ value }: { value: number }) {
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (reduce) {
      setShown(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 0.9,
      ease: "easeOut",
      onUpdate: (v) => setShown(Math.round(v)),
    });
    return () => controls.stop();
  }, [value, reduce]);

  return <>{pad2(shown)}</>;
}

function KpiIcon({ path }: { path: string }) {
  return (
    <svg
      aria-hidden="true"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={path} />
    </svg>
  );
}

export default function AdminConsole() {
  const [ready, setReady] = useState(false);
  const [adminKey, setAdminKey] = useState("");
  const [keyInput, setKeyInput] = useState("");
  const [showKey, setShowKey] = useState(false);

  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [filter, setFilter] = useState("ALL");
  const [search, setSearch] = useState("");
  const [ndaOnly, setNdaOnly] = useState(false);
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [lastSynced, setLastSynced] = useState<string | null>(null);
  const [copiedTag, setCopiedTag] = useState<string | null>(null);
  const [error, setError] = useState("");

  const load = useCallback(async (key: string) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/inquiries", {
        headers: { "x-admin-key": key },
        cache: "no-store",
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (res.status === 401) {
          sessionStorage.removeItem(STORAGE_KEY);
          setAdminKey("");
        }
        setError(data.error ?? "Could not load inquiries.");
        setLoading(false);
        return false;
      }
      const list: Inquiry[] = data.inquiries ?? [];
      setInquiries(list);
      setLastSynced(
        new Date().toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
        })
      );
      setLoading(false);
      return true;
    } catch {
      setError("Network error. Please retry.");
      setLoading(false);
      return false;
    }
  }, []);

  useEffect(() => {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    if (saved) {
      setAdminKey(saved);
      load(saved);
    }
    setReady(true);
  }, [load]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    const key = keyInput.trim();
    if (!key) {
      setError("Please enter your access key.");
      return;
    }
    const ok = await load(key);
    if (ok) {
      sessionStorage.setItem(STORAGE_KEY, key);
      setAdminKey(key);
      setKeyInput("");
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(STORAGE_KEY);
    setAdminKey("");
    setInquiries([]);
    setSelectedId(null);
    setError("");
  };

  const changeStatus = async (id: string, status: string) => {
    setError("");
    setUpdatingId(id);
    try {
      const res = await fetch("/api/admin/inquiries", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "x-admin-key": adminKey,
        },
        body: JSON.stringify({ id, status }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error ?? "Could not update status.");
        setUpdatingId(null);
        return;
      }
      setInquiries((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status } : item))
      );
    } catch {
      setError("Network error. Please retry.");
    } finally {
      setUpdatingId(null);
    }
  };

  const copyText = async (tag: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedTag(tag);
      setTimeout(() => setCopiedTag(null), 1800);
    } catch {
      // Clipboard blocked in non-secure context
    }
  };

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase();
    const filtered = inquiries.filter((item) => {
      if (filter !== "ALL" && item.status !== filter) return false;
      if (ndaOnly && !item.requiresNda) return false;
      if (!q) return true;
      return (
        item.referenceId.toLowerCase().includes(q) ||
        item.fullName.toLowerCase().includes(q) ||
        item.organization.toLowerCase().includes(q) ||
        item.workEmail.toLowerCase().includes(q) ||
        item.engagementType.toLowerCase().includes(q) ||
        item.projectBrief.toLowerCase().includes(q)
      );
    });

    return [...filtered].sort((a, b) => {
      const da = new Date(a.createdAt).getTime();
      const db = new Date(b.createdAt).getTime();
      return sortOrder === "newest" ? db - da : da - db;
    });
  }, [inquiries, filter, ndaOnly, search, sortOrder]);

  useEffect(() => {
    if (visible.length === 0) {
      setSelectedId(null);
      return;
    }
    if (!selectedId || !visible.some((v) => v.id === selectedId)) {
      setSelectedId(visible[0].id);
    }
  }, [visible, selectedId]);

  const selectedItem = useMemo(
    () => visible.find((v) => v.id === selectedId) ?? null,
    [visible, selectedId]
  );

  const countFor = (key: string) =>
    key === "ALL"
      ? inquiries.length
      : inquiries.filter((item) => item.status === key).length;

  const activePipelineCount = inquiries.filter(
    (i) => i.status !== "ARCHIVED"
  ).length;
  const discoveryOrProposalCount = inquiries.filter(
    (i) => i.status === "DISCOVERY_SCHEDULED" || i.status === "PROPOSAL_SENT"
  ).length;
  const ndaCount = inquiries.filter((i) => i.requiresNda).length;

  const exportCsv = () => {
    if (visible.length === 0) return;
    const headers = [
      "Reference ID",
      "Status",
      "Full Name",
      "Work Email",
      "Organization",
      "Engagement Type",
      "Budget Range",
      "Timeline",
      "Mutual NDA",
      "Created At",
      "Project Brief",
    ];
    const safeCell = (val: string) => {
      const clean = val.replace(/\r?\n/g, " ");
      const guarded = /^[=+\-@]/.test(clean) ? `'${clean}` : clean;
      return `"${guarded.replace(/"/g, '""')}"`;
    };
    const rows = visible.map((i) =>
      [
        i.referenceId,
        i.status,
        i.fullName,
        i.workEmail,
        i.organization,
        i.engagementType,
        i.budgetRange,
        i.timeline,
        i.requiresNda ? "Yes" : "No",
        new Date(i.createdAt).toISOString(),
        i.projectBrief,
      ]
        .map(safeCell)
        .join(",")
    );
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `calder-inquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!ready) return null;

  if (!adminKey) {
    return (
      <MotionConfig reducedMotion="user">
        <motion.form
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: EASE }}
          onSubmit={handleLogin}
          className={`${panel} relative mx-auto max-w-md overflow-hidden p-8 sm:p-10`}
        >
          <div className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-[#60A5FA] to-[#2DD4BF]" />

          <div className="relative mx-auto flex h-28 w-28 items-center justify-center">
            <span
              aria-hidden="true"
              className="absolute inset-0 animate-[spin_18s_linear_infinite] rounded-full border border-dashed border-terracotta/40 motion-reduce:animate-none"
            />
            <span className="flex h-18 w-18 items-center justify-center rounded-2xl bg-midnight text-white">
              <svg
                aria-hidden="true"
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="4" y="10" width="16" height="10" rx="2" />
                <path d="M8 10V7a4 4 0 0 1 8 0v3" />
              </svg>
            </span>
          </div>

          <div className="mt-6 text-center">
            <span className="rounded-full border border-sage/30 bg-sage/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-sage">
              Restricted Access
            </span>
            <h2 className="mt-4 text-2xl font-semibold text-charcoal">
              CEO Executive Console
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Authenticate with your private access key to review client briefs
              and manage pipeline stages.
            </p>
          </div>

          <label
            htmlFor="adminKey"
            className="mb-2 mt-8 block font-mono text-[11px] uppercase tracking-widest text-muted"
          >
            Access key
          </label>
          <div className="relative">
            <input
              id="adminKey"
              type={showKey ? "text" : "password"}
              autoComplete="current-password"
              value={keyInput}
              onChange={(e) => setKeyInput(e.target.value)}
              placeholder="Enter ADMIN_ACCESS_KEY"
              className="w-full rounded-xl border border-taupe bg-white py-3 pl-4 pr-16 text-sm text-charcoal outline-none transition-all focus:border-terracotta focus:ring-4 focus:ring-terracotta/15"
            />
            <button
              type="button"
              onClick={() => setShowKey((s) => !s)}
              className="absolute right-3 top-1/2 -translate-y-1/2 font-mono text-[11px] uppercase tracking-wider text-muted hover:text-charcoal"
            >
              {showKey ? "Hide" : "Show"}
            </button>
          </div>

          {error && (
            <motion.p
              role="alert"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {error}
            </motion.p>
          )}

          <button
            type="submit"
            disabled={loading}
            className={`${primaryButton} group mt-6 inline-flex w-full items-center justify-center gap-2 px-8 py-3.5 text-sm font-medium disabled:opacity-60`}
          >
            {loading ? "Verifying key..." : "Enter console"}
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              &rarr;
            </span>
          </button>

          <p className="mt-5 text-center font-mono text-[11px] text-muted">
            Session stays in local browser memory only.
          </p>
        </motion.form>
      </MotionConfig>
    );
  }

  const kpis = [
    {
      label: "Total Dossiers",
      value: inquiries.length,
      note: "All logged briefs",
      accent: "text-charcoal",
      icon: "M3 7h6l2 2h10v10H3z",
    },
    {
      label: "Active Pipeline",
      value: activePipelineCount,
      note: "Excluding archived",
      accent: "text-terracotta",
      icon: "M3 12h4l3-7 4 14 3-7h4",
    },
    {
      label: "Discovery & Proposal",
      value: discoveryOrProposalCount,
      note: "In active evaluation",
      accent: "text-sage",
      icon: "M11 5a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM20 20l-4.5-4.5",
    },
    {
      label: "Mutual NDA",
      value: ndaCount,
      note: "NDA requested leads",
      accent: "text-charcoal",
      icon: "M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6z",
    },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <div className="space-y-8">
        {/* Executive KPI Strip */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {kpis.map((kpi, index) => {
            const share = inquiries.length
              ? (kpi.value / inquiries.length) * 100
              : 0;
            return (
              <motion.div
                key={kpi.label}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08, ease: EASE }}
              >
                <div className={`${panel} ${cardGlow} h-full p-6`}>
                  <TopLine />
                  <div className="flex items-start justify-between gap-3">
                    <p className="font-mono text-[11px] uppercase tracking-widest text-muted">
                      {kpi.label}
                    </p>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-limestone text-terracotta transition-all duration-300 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-terracotta group-hover:text-white group-hover:shadow-[0_0_30px_2px_rgba(96,165,250,0.75)]">
                      <KpiIcon path={kpi.icon} />
                    </span>
                  </div>
                  <p
                    className={`mt-2 font-mono text-4xl font-semibold ${kpi.accent}`}
                  >
                    <CountUp value={kpi.value} />
                  </p>
                  <p className="mt-1 text-xs text-muted">{kpi.note}</p>
                  <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-limestone">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${share}%` }}
                      transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
                      className="h-full rounded-full bg-linear-to-r from-[#60A5FA] to-[#2DD4BF]"
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Controls Bar */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3, ease: EASE }}
          className={`${panel} p-5`}
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex-1 lg:max-w-md">
              <input
                type="search"
                aria-label="Search inquiries"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by Ref ID, client, organization, email or brief..."
                className="w-full rounded-xl border border-taupe bg-alabaster/60 px-4 py-2.5 text-sm text-charcoal outline-none transition-all focus:border-terracotta focus:bg-white focus:ring-4 focus:ring-terracotta/15"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                aria-pressed={ndaOnly}
                onClick={() => setNdaOnly((prev) => !prev)}
                className={
                  ndaOnly
                    ? "rounded-full border border-sage bg-sage px-4 py-2 text-xs font-medium text-white"
                    : ghostButton
                }
              >
                NDA Only
              </button>

              <select
                aria-label="Sort inquiries"
                value={sortOrder}
                onChange={(e) =>
                  setSortOrder(e.target.value as "newest" | "oldest")
                }
                className="rounded-full border border-taupe bg-white px-3.5 py-2 text-xs font-medium text-charcoal outline-none focus:border-terracotta"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
              </select>

              <button
                type="button"
                onClick={exportCsv}
                disabled={visible.length === 0}
                className={ghostButton}
              >
                Export CSV
              </button>

              <button
                type="button"
                onClick={() => load(adminKey)}
                className={`${ghostButton} inline-flex items-center gap-2`}
              >
                <svg
                  aria-hidden="true"
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={loading ? "animate-spin" : ""}
                >
                  <path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5" />
                </svg>
                {loading ? "Syncing..." : "Refresh"}
              </button>

              <button
                type="button"
                onClick={handleLogout}
                className="rounded-full border border-taupe bg-white px-4 py-2 text-xs font-medium text-charcoal transition-colors hover:border-red-400 hover:text-red-600"
              >
                Sign out
              </button>
            </div>
          </div>

          {/* Status Tabs */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-taupe pt-4">
            <div
              role="group"
              aria-label="Filter inquiries by status"
              className="flex flex-wrap gap-2"
            >
              {["ALL", ...INQUIRY_STATUSES].map((key) => {
                const active = filter === key;
                return (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(key)}
                    className={`relative rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? "border-transparent text-white"
                        : "border-taupe bg-alabaster/50 text-charcoal hover:border-terracotta hover:text-terracotta"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="status-filter-pill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-full bg-terracotta"
                      />
                    )}
                    <span className="relative inline-flex items-center gap-2">
                      {key === "ALL" ? "All" : formatLabel(key)}
                      <span
                        className={`font-mono text-[11px] ${
                          active ? "text-white/80" : "text-sage"
                        }`}
                      >
                        {pad2(countFor(key))}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            {lastSynced && (
              <span className="inline-flex items-center gap-2 font-mono text-[11px] text-muted">
                <span className="h-2 w-2 animate-pulse rounded-full bg-sage motion-reduce:animate-none" />
                Last synced: {lastSynced}
              </span>
            )}
          </div>
        </motion.div>

        {error && (
          <motion.p
            role="alert"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {error}
          </motion.p>
        )}

        {!loading && visible.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: EASE }}
            className={`${panel} p-12 text-center`}
          >
            <p className="font-mono text-xs uppercase tracking-widest text-sage">
              Pipeline Clear
            </p>
            <p className="mt-3 text-xl font-semibold text-charcoal">
              {inquiries.length === 0
                ? "No project inquiries recorded yet."
                : "No inquiries match your active search or filter."}
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm text-muted">
              {inquiries.length === 0
                ? "Submissions from the /contact intake form appear here in real time with full technical brief details."
                : "Try clearing the search box, turning off NDA-only, or switching back to All."}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {inquiries.length > 0 ? (
                <button
                  type="button"
                  onClick={() => {
                    setFilter("ALL");
                    setSearch("");
                    setNdaOnly(false);
                  }}
                  className={`${primaryButton} px-6 py-2.5 text-xs font-medium`}
                >
                  Reset all filters
                </button>
              ) : (
                <Link href="/contact" className={ghostButton}>
                  Open /contact form &rarr;
                </Link>
              )}
            </div>
          </motion.div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
            {/* Left Pipeline List */}
            <div className="relative space-y-3 lg:col-span-5">
              <AnimatePresence mode="popLayout">
                {visible.map((item, index) => {
                  const selected = item.id === selectedItem?.id;
                  return (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, x: -24 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -24 }}
                      transition={{
                        duration: 0.35,
                        delay: Math.min(index * 0.05, 0.3),
                        ease: EASE,
                      }}
                    >
                      <button
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setSelectedId(item.id)}
                        className={`${cardGlow} w-full rounded-2xl border bg-white p-5 text-left ${
                          selected ? "border-terracotta" : "border-taupe"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`absolute inset-y-0 left-0 w-1 bg-linear-to-b from-[#60A5FA] to-[#2DD4BF] transition-opacity duration-300 ${
                            selected ? "opacity-100" : "opacity-0"
                          }`}
                        />
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-xs font-semibold text-terracotta">
                            {item.referenceId}
                          </span>
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-[10px] font-medium ${
                              statusStyle[item.status] ?? statusStyle.ARCHIVED
                            }`}
                          >
                            {formatLabel(item.status)}
                          </span>
                        </div>

                        <div className="mt-3 flex items-center gap-3">
                          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-midnight text-sm font-semibold uppercase text-white">
                            {item.organization.slice(0, 2)}
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-base font-semibold text-charcoal">
                              {item.organization}
                            </p>
                            <p className="truncate text-xs text-muted">
                              {item.fullName} &middot; {item.workEmail}
                            </p>
                          </div>
                        </div>

                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-taupe/70 pt-3 font-mono text-[11px] text-muted">
                          <span>{item.budgetRange}</span>
                          <div className="flex items-center gap-2">
                            {item.requiresNda && (
                              <span className="rounded bg-sage/15 px-1.5 py-0.5 text-[10px] text-sage">
                                NDA
                              </span>
                            )}
                            <span>
                              {new Date(item.createdAt).toLocaleDateString(
                                "en-GB"
                              )}
                            </span>
                          </div>
                        </div>
                      </button>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

            {/* Right Dossier Inspector */}
            <div className="lg:sticky lg:top-24 lg:col-span-7">
              <AnimatePresence mode="wait">
                {selectedItem && (
                  <motion.div
                    key={selectedItem.id}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ duration: 0.3, ease: EASE }}
                    className={`${panel} relative overflow-hidden p-7`}
                  >
                    <div className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-[#60A5FA] to-[#2DD4BF]" />

                    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-taupe pb-6">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-mono text-sm font-semibold text-terracotta">
                            {selectedItem.referenceId}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              copyText("ref", selectedItem.referenceId)
                            }
                            className="rounded border border-taupe px-2 py-0.5 font-mono text-[10px] text-muted hover:border-terracotta hover:text-terracotta"
                          >
                            {copiedTag === "ref" ? "Copied" : "Copy Ref"}
                          </button>
                          {selectedItem.requiresNda && (
                            <span className="rounded-full border border-sage/40 bg-sage/10 px-2.5 py-0.5 text-[11px] font-medium text-sage">
                              Mutual NDA Requested
                            </span>
                          )}
                        </div>

                        <h3 className="mt-3 text-2xl font-semibold text-charcoal">
                          {selectedItem.organization}
                        </h3>
                        <p className="mt-1 text-sm text-muted">
                          Submitted by{" "}
                          <strong className="font-medium text-charcoal">
                            {selectedItem.fullName}
                          </strong>{" "}
                          on{" "}
                          {new Date(selectedItem.createdAt).toLocaleString(
                            "en-GB"
                          )}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            copyText("email", selectedItem.workEmail)
                          }
                          className={ghostButton}
                        >
                          {copiedTag === "email"
                            ? "Email Copied"
                            : "Copy Email"}
                        </button>
                        <a
                          href={`mailto:${selectedItem.workEmail}?subject=${encodeURIComponent(
                            `Re: [${selectedItem.referenceId}] ${selectedItem.organization} — Calder Systems`
                          )}`}
                          className={`${primaryButton} px-5 py-2 text-xs font-medium`}
                        >
                          Reply to Client &rarr;
                        </a>
                      </div>
                    </div>

                    {/* Pipeline Stage Controls */}
                    <div className="mt-6">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11px] uppercase tracking-widest text-muted">
                          Pipeline Stage
                        </span>
                        {updatingId === selectedItem.id && (
                          <span className="animate-pulse font-mono text-[11px] text-terracotta">
                            Saving stage...
                          </span>
                        )}
                      </div>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {INQUIRY_STATUSES.map((st) => {
                          const active = selectedItem.status === st;
                          return (
                            <button
                              key={st}
                              type="button"
                              aria-pressed={active}
                              disabled={updatingId === selectedItem.id}
                              onClick={() => changeStatus(selectedItem.id, st)}
                              className={`relative rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors disabled:opacity-60 ${
                                active
                                  ? "border-transparent text-cream"
                                  : "border-taupe bg-alabaster text-charcoal hover:border-terracotta hover:text-terracotta"
                              }`}
                            >
                              {active && (
                                <motion.span
                                  layoutId="pipeline-stage-pill"
                                  transition={{
                                    type: "spring",
                                    stiffness: 380,
                                    damping: 32,
                                  }}
                                  className="absolute inset-0 rounded-full bg-midnight"
                                />
                              )}
                              <span className="relative">
                                {formatLabel(st)}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Structured Metadata */}
                    <div className="mt-6 grid gap-3 sm:grid-cols-3">
                      {[
                        ["Engagement", selectedItem.engagementType],
                        ["Budget Tier", selectedItem.budgetRange],
                        ["Target Timeline", selectedItem.timeline],
                      ].map(([label, value]) => (
                        <div
                          key={label}
                          className={`${cardGlow} rounded-xl border border-taupe bg-alabaster p-4`}
                        >
                          <TopLine />
                          <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                            {label}
                          </p>
                          <p className="mt-1 text-sm font-medium text-charcoal">
                            {value}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Brief Section */}
                    <div className="mt-6">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11px] uppercase tracking-widest text-muted">
                          Technical Brief
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            copyText("brief", selectedItem.projectBrief)
                          }
                          className="font-mono text-[11px] text-terracotta hover:underline"
                        >
                          {copiedTag === "brief"
                            ? "Brief Copied"
                            : "Copy Brief"}
                        </button>
                      </div>
                      <div className="mt-2.5 whitespace-pre-line break-words rounded-xl border border-taupe border-l-4 border-l-terracotta bg-alabaster p-5 text-sm leading-relaxed text-charcoal">
                        {selectedItem.projectBrief}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>
    </MotionConfig>
  );
}