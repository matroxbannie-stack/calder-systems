"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BUDGET_RANGES,
  ENGAGEMENT_TYPES,
  TIMELINES,
  inquirySchema,
} from "@/lib/validations/inquiry";

const EASE = [0.22, 1, 0.36, 1] as const;

type FormState = {
  fullName: string;
  workEmail: string;
  organization: string;
  engagementType: string;
  budgetRange: string;
  timeline: string;
  projectBrief: string;
  requiresNda: boolean;
};

const initialState: FormState = {
  fullName: "",
  workEmail: "",
  organization: "",
  engagementType: "",
  budgetRange: "",
  timeline: "",
  projectBrief: "",
  requiresNda: false,
};

const inputClass =
  "w-full rounded-xl border bg-white px-4 py-3 text-sm text-charcoal outline-none transition-all duration-200 placeholder:text-muted/60 focus:border-terracotta focus:ring-4 focus:ring-terracotta/15";

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p role="alert" className="mt-1.5 text-xs text-red-600">
      {message}
    </p>
  );
}

function Label({ htmlFor, children }: { htmlFor: string; children: string }) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-2 block font-mono text-[11px] uppercase tracking-widest text-muted"
    >
      {children}
    </label>
  );
}

export default function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [formError, setFormError] = useState("");
  const [referenceId, setReferenceId] = useState("");
  const [copied, setCopied] = useState(false);

  const update =
    (key: keyof FormState) =>
    (
      e: ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >
    ) => {
      setForm((prev) => ({ ...prev, [key]: e.target.value }));
      if (errors[key]) setErrors((prev) => ({ ...prev, [key]: "" }));
    };

  const borderFor = (key: string) =>
    errors[key] ? "border-red-400" : "border-taupe";

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError("");

    const parsed = inquirySchema.safeParse(form);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      setFormError("Please correct the highlighted fields.");
      return;
    }

    setErrors({});
    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        if (data.fieldErrors) setErrors(data.fieldErrors);
        setFormError(
          data.error ?? "Something went wrong. Please try again shortly."
        );
        setStatus("idle");
        return;
      }

      setReferenceId(data.referenceId);
      setStatus("done");
    } catch {
      setFormError("Network error. Please check your connection and retry.");
      setStatus("idle");
    }
  };

  const copyReference = async () => {
    try {
      await navigator.clipboard.writeText(referenceId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const reset = () => {
    setForm(initialState);
    setErrors({});
    setFormError("");
    setReferenceId("");
    setStatus("idle");
  };

  return (
    <AnimatePresence mode="wait">
      {status === "done" ? (
        <motion.div
          key="success"
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="relative overflow-hidden rounded-2xl border border-taupe bg-white p-8 text-center shadow-[0_24px_60px_-20px_rgba(8,16,31,0.2)] md:p-12"
        >
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-terracotta/15 blur-[90px]" />
          <div className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-sage/15 blur-[90px]" />
          <div className="relative">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-sage/15 text-sage">
              <svg
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </span>
            <h2 className="mt-6 text-3xl font-semibold text-charcoal">
              Inquiry received.
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
              Your brief is with the CEO. Expect a personal reply within 24
              hours. Keep your reference ID for any follow-up.
            </p>

            <div className="mx-auto mt-8 max-w-sm rounded-2xl border border-taupe bg-limestone p-5">
              <p className="font-mono text-[11px] uppercase tracking-widest text-muted">
                Reference ID
              </p>
              <p className="mt-2 break-all font-mono text-2xl font-semibold text-terracotta">
                {referenceId}
              </p>
              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={copyReference}
                className="mt-4 inline-flex items-center gap-2 rounded-full border border-taupe bg-white px-4 py-2 text-xs font-medium text-charcoal transition-colors hover:border-terracotta hover:text-terracotta"
              >
                {copied ? "Copied" : "Copy ID"}
              </motion.button>
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={reset}
              className="mt-8 text-sm font-medium text-terracotta transition-colors hover:text-terracotta-dark"
            >
              Send another inquiry
            </motion.button>
          </div>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.5, ease: EASE }}
          onSubmit={handleSubmit}
          noValidate
          className="relative overflow-hidden rounded-2xl border border-taupe bg-white p-6 shadow-[0_24px_60px_-20px_rgba(8,16,31,0.18)] md:p-10"
        >
          <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-terracotta/10 blur-[100px]" />

          <div className="relative grid gap-6 md:grid-cols-2">
            <div>
              <Label htmlFor="fullName">Full name</Label>
              <input
                id="fullName"
                type="text"
                autoComplete="name"
                value={form.fullName}
                onChange={update("fullName")}
                placeholder="Jane Doe"
                className={`${inputClass} ${borderFor("fullName")}`}
              />
              <FieldError message={errors.fullName} />
            </div>

            <div>
              <Label htmlFor="workEmail">Work email</Label>
              <input
                id="workEmail"
                type="email"
                autoComplete="email"
                value={form.workEmail}
                onChange={update("workEmail")}
                placeholder="jane@company.com"
                className={`${inputClass} ${borderFor("workEmail")}`}
              />
              <FieldError message={errors.workEmail} />
            </div>

            <div className="md:col-span-2">
              <Label htmlFor="organization">Organization</Label>
              <input
                id="organization"
                type="text"
                autoComplete="organization"
                value={form.organization}
                onChange={update("organization")}
                placeholder="Company or project name"
                className={`${inputClass} ${borderFor("organization")}`}
              />
              <FieldError message={errors.organization} />
            </div>

            <fieldset className="md:col-span-2">
              <legend className="mb-2 block font-mono text-[11px] uppercase tracking-widest text-muted">
                Engagement model
              </legend>
              <div className="grid gap-3 sm:grid-cols-3">
                {ENGAGEMENT_TYPES.map((type) => {
                  const selected = form.engagementType === type;
                  return (
                    <motion.label
                      key={type}
                      whileTap={{ scale: 0.97 }}
                      className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 text-sm transition-all duration-200 ${
                        selected
                          ? "border-terracotta bg-terracotta/5 text-charcoal shadow-[0_10px_30px_-12px_rgba(37,99,235,0.4)]"
                          : `${borderFor("engagementType")} text-charcoal hover:-translate-y-0.5 hover:border-terracotta/40`
                      }`}
                    >
                      <input
                        type="radio"
                        name="engagementType"
                        value={type}
                        checked={selected}
                        onChange={update("engagementType")}
                        className="sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                          selected
                            ? "border-terracotta bg-terracotta"
                            : "border-taupe"
                        }`}
                      >
                        {selected && (
                          <span className="h-1.5 w-1.5 rounded-full bg-white" />
                        )}
                      </span>
                      {type}
                    </motion.label>
                  );
                })}
              </div>
              <FieldError message={errors.engagementType} />
            </fieldset>

            <div>
              <Label htmlFor="budgetRange">Budget tier</Label>
              <select
                id="budgetRange"
                value={form.budgetRange}
                onChange={update("budgetRange")}
                className={`${inputClass} ${borderFor("budgetRange")}`}
              >
                <option value="">Select a budget tier</option>
                {BUDGET_RANGES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
              <FieldError message={errors.budgetRange} />
            </div>

            <div>
              <Label htmlFor="timeline">Target timeline</Label>
              <select
                id="timeline"
                value={form.timeline}
                onChange={update("timeline")}
                className={`${inputClass} ${borderFor("timeline")}`}
              >
                <option value="">Select a timeline</option>
                {TIMELINES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
              <FieldError message={errors.timeline} />
            </div>

            <div className="md:col-span-2">
              <Label htmlFor="projectBrief">Project brief</Label>
              <textarea
                id="projectBrief"
                rows={6}
                value={form.projectBrief}
                onChange={update("projectBrief")}
                placeholder="What are you building, who is it for, and what does success look like?"
                className={`${inputClass} resize-y ${borderFor("projectBrief")}`}
              />
              <div className="mt-1.5 flex items-start justify-between gap-4">
                <FieldError message={errors.projectBrief} />
                <p className="ml-auto font-mono text-[11px] text-muted">
                  {form.projectBrief.trim().length} / 5000
                </p>
              </div>
            </div>

            <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-taupe bg-limestone p-4 md:col-span-2">
              <input
                type="checkbox"
                checked={form.requiresNda}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    requiresNda: e.target.checked,
                  }))
                }
                className="mt-0.5 h-4 w-4 accent-[#2563EB]"
              />
              <span className="text-sm leading-relaxed text-charcoal">
                I would like a mutual NDA signed before sharing detailed
                project information.
              </span>
            </label>
          </div>

          <AnimatePresence>
            {formError && (
              <motion.p
                role="alert"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="relative mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                {formError}
              </motion.p>
            )}
          </AnimatePresence>

          <div className="relative mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs leading-relaxed text-muted sm:max-w-xs">
              Your details are used only to respond to this inquiry.
            </p>
            <motion.button
              type="submit"
              whileTap={{ scale: 0.97 }}
              disabled={status === "sending"}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-terracotta px-8 py-4 text-sm font-medium text-white shadow-[0_12px_40px_-8px_rgba(37,99,235,0.7)] transition-all hover:-translate-y-0.5 hover:bg-terracotta-dark disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === "sending" ? "Sending..." : "Send inquiry"}
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                &rarr;
              </span>
            </motion.button>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}