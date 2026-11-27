"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type FormEvent,
} from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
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
      setLastSynced(new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }));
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
      <motion.form
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE }}
        onSubmit={handleLogin}
        className="relative mx-auto max-w-md overflow-hidden rounded-2xl border border-taupe bg-white p-8 shadow-[0_24px_60px_-20px_rgba(8,16,31,0.2)]"
      >
        <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-terracotta/15 blur-[90px]" />
        <div className="relative">
          <div className="flex items-center justify-between">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-limestone text-terracotta">
              <svg
                width="24"
                height="24"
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
            <span className="rounded-full border border-sage/30 bg-sage/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-sage">
              Restricted Access
            </span>
          </div>

          <h2 className="mt-5 text-2xl font-semibold text-charcoal">
            CEO Executive Console
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Authenticate with your private access key to review client briefs
            and manage pipeline stages.
          </p>

          <label
            htmlFor="adminKey"
            className="mb-2 mt-6 block font-mono text-[11px] uppercase tracking-widest text-muted"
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
            <p
              role="alert"
              className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {error}
            </p>
          )}

          <motion.button
            type="submit"
            whileTap={{ scale: 0.97 }}
            disabled={loading}
            className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-terracotta px-8 py-3.5 text-sm font-medium text-white shadow-[0_12px_40px_-8px_rgba(37,99,235,0.7)] transition-all hover:-translate-y-0.5 hover:bg-terracotta-dark disabled:opacity-60"
          >
            {loading ? "Verifying key..." : "Enter console"}
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              &rarr;
            </span>
          </motion.button>

          <p className="mt-5 text-center font-mono text-[11px] text-muted">
            Session stays in local browser memory only.
          </p>
        </div>
      </motion.form>
    );
  }

  return (
    <div className="space-y-8">
      {/* Executive KPI Strip */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: "Total Dossiers",
            value: pad2(inquiries.length),
            note: "All logged briefs",
            accent: "text-charcoal",
          },
          {
            label: "Active Pipeline",
            value: pad2(activePipelineCount),
            note: "Excluding archived",
            accent: "text-terracotta",
          },
          {
            label: "Discovery & Proposal",
            value: pad2(discoveryOrProposalCount),
            note: "In active evaluation",
            accent: "text-sage",
          },
          {
            label: "Mutual NDA",
            value: pad2(ndaCount),
            note: "NDA requested leads",
            accent: "text-charcoal",
          },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-2xl border border-taupe bg-white p-5 shadow-[0_8px_30px_-12px_rgba(8,16,31,0.08)]"
          >
            <p className="font-mono text-[11px] uppercase tracking-widest text-muted">
              {kpi.label}
            </p>
            <p className={`mt-2 font-mono text-3xl font-semibold ${kpi.accent}`}>
              {kpi.value}
            </p>
            <p className="mt-1 text-xs text-muted">{kpi.note}</p>
          </div>
        ))}
      </div>

      {/* Controls Bar: Search, Filters & Actions */}
      <div className="rounded-2xl border border-taupe bg-white p-5 shadow-[0_8px_30px_-12px_rgba(8,16,31,0.08)]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 lg:max-w-md">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by Ref ID, client, organization, email or brief..."
              className="w-full rounded-xl border border-taupe bg-alabaster/60 px-4 py-2.5 text-sm text-charcoal outline-none transition-all focus:border-terracotta focus:bg-white focus:ring-4 focus:ring-terracotta/15"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setNdaOnly((prev) => !prev)}
              className={`rounded-full border px-3.5 py-2 text-xs font-medium transition-colors ${
                ndaOnly
                  ? "border-sage bg-sage text-white"
                  : "border-taupe bg-white text-charcoal hover:border-sage"
              }`}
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
              className="rounded-full border border-taupe bg-white px-4 py-2 text-xs font-medium text-charcoal transition-colors hover:border-terracotta hover:text-terracotta disabled:opacity-40"
            >
              Export CSV
            </button>

            <button
              type="button"
              onClick={() => load(adminKey)}
              className="rounded-full border border-taupe bg-white px-4 py-2 text-xs font-medium text-charcoal transition-colors hover:border-terracotta hover:text-terracotta"
            >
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
                  className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all ${
                    active
                      ? "border-terracotta bg-terracotta text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.6)]"
                      : "border-taupe bg-alabaster/50 text-charcoal hover:border-terracotta hover:text-terracotta"
                  }`}
                >
                  {key === "ALL" ? "All" : formatLabel(key)}
                  <span
                    className={`font-mono text-[11px] ${
                      active ? "text-white/80" : "text-sage"
                    }`}
                  >
                    {pad2(countFor(key))}
                  </span>
                </button>
              );
            })}
          </div>

          {lastSynced && (
            <span className="font-mono text-[11px] text-muted">
              Last synced: {lastSynced}
            </span>
          )}
        </div>
      </div>

      {error && (
        <p
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {error}
        </p>
      )}

      {/* Empty State */}
      {!loading && visible.length === 0 ? (
        <div className="rounded-2xl border border-taupe bg-white p-12 text-center shadow-[0_8px_30px_-12px_rgba(8,16,31,0.08)]">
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
                className="rounded-full bg-terracotta px-6 py-2.5 text-xs font-medium text-white hover:bg-terracotta-dark"
              >
                Reset all filters
              </button>
            ) : (
              <Link
                href="/contact"
                className="rounded-full border border-taupe bg-alabaster px-6 py-2.5 text-xs font-medium text-charcoal hover:border-terracotta hover:text-terracotta"
              >
                Open /contact form &rarr;
              </Link>
            )}
          </div>
        </div>
      ) : (
        /* Master-Detail Executive Split Workspace */
        <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left Pipeline List */}
          <div className="space-y-3 lg:col-span-5">
            {visible.map((item) => {
              const selected = item.id === selectedItem?.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`w-full rounded-2xl border p-5 text-left transition-all ${
                    selected
                      ? "border-terracotta bg-white shadow-[0_16px_40px_-16px_rgba(37,99,235,0.3)]"
                      : "border-taupe bg-white/80 hover:border-terracotta/40 hover:bg-white"
                  }`}
                >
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

                  <p className="mt-2.5 text-base font-semibold text-charcoal">
                    {item.organization}
                  </p>
                  <p className="text-xs text-muted">
                    {item.fullName} &middot; {item.workEmail}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-taupe/70 pt-3 font-mono text-[11px] text-muted">
                    <span>{item.budgetRange}</span>
                    <div className="flex items-center gap-2">
                      {item.requiresNda && (
                        <span className="rounded bg-sage/15 px-1.5 py-0.5 text-[10px] text-sage">
                          NDA
                        </span>
                      )}
                      <span>
                        {new Date(item.createdAt).toLocaleDateString("en-GB")}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Dossier Inspector */}
          <div className="lg:sticky lg:top-24 lg:col-span-7">
            <AnimatePresence mode="wait">
              {selectedItem && (
                <motion.div
                  key={selectedItem.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25, ease: EASE }}
                  className="rounded-2xl border border-taupe bg-white p-7 shadow-[0_20px_50px_-20px_rgba(8,16,31,0.16)]"
                >
                  {/* Top Header */}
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
                        className="rounded-full border border-taupe px-4 py-2 text-xs font-medium text-charcoal hover:border-terracotta hover:text-terracotta"
                      >
                        {copiedTag === "email" ? "Email Copied" : "Copy Email"}
                      </button>
                      <a
                        href={`mailto:${selectedItem.workEmail}?subject=${encodeURIComponent(
                          `Re: [${selectedItem.referenceId}] ${selectedItem.organization} — Calder Systems`
                        )}`}
                        className="rounded-full bg-terracotta px-5 py-2 text-xs font-medium text-white hover:bg-terracotta-dark"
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
                        <span className="font-mono text-[11px] text-terracotta">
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
                            disabled={updatingId === selectedItem.id}
                            onClick={() => changeStatus(selectedItem.id, st)}
                            className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all disabled:opacity-60 ${
                              active
                                ? "border-midnight bg-midnight text-cream"
                                : "border-taupe bg-alabaster text-charcoal hover:border-terracotta hover:text-terracotta"
                            }`}
                          >
                            {formatLabel(st)}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Structured Metadata */}
                  <div className="mt-6 grid gap-4 rounded-xl border border-taupe bg-alabaster/70 p-4 sm:grid-cols-3">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                        Engagement
                      </p>
                      <p className="mt-1 text-sm font-medium text-charcoal">
                        {selectedItem.engagementType}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                        Budget Tier
                      </p>
                      <p className="mt-1 text-sm font-medium text-charcoal">
                        {selectedItem.budgetRange}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                        Target Timeline
                      </p>
                      <p className="mt-1 text-sm font-medium text-charcoal">
                        {selectedItem.timeline}
                      </p>
                    </div>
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
                        {copiedTag === "brief" ? "Brief Copied" : "Copy Brief"}
                      </button>
                    </div>
                    <div className="mt-2.5 whitespace-pre-line rounded-xl border border-taupe bg-alabaster p-5 text-sm leading-relaxed text-charcoal">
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
  );
}