"use client";

import { useState } from "react";
import Link from "next/link";

const FILTERS = [
  "All",
  "SaaS Platforms",
  "FinTech & Commerce",
  "Enterprise Systems",
  "AI & Automation",
];

const PROJECTS = [
  {
    category: "SaaS Platforms",
    title: "Subscription Management Platform",
    summary:
      "A multi-tenant workspace for plans, renewals, invoices and customer self-service.",
    features: ["Multi-tenancy", "Billing", "Role access"],
  },
  {
    category: "SaaS Platforms",
    title: "Appointment Booking Suite",
    summary:
      "Online scheduling with staff calendars, automated reminders and an admin console.",
    features: ["Calendars", "Reminders", "Admin console"],
  },
  {
    category: "SaaS Platforms",
    title: "Client Project Portal",
    summary:
      "A shared space for milestones, files, approvals and progress updates.",
    features: ["Milestones", "File sharing", "Approvals"],
  },
  {
    category: "FinTech & Commerce",
    title: "Invoice and Collections Hub",
    summary:
      "Invoice creation, payment links, follow-ups and a clear view of outstanding balances.",
    features: ["Payment links", "Follow-ups", "Reporting"],
  },
  {
    category: "FinTech & Commerce",
    title: "Headless Commerce Storefront",
    summary:
      "A fast storefront with product catalogue, checkout and order management.",
    features: ["Catalogue", "Checkout", "Orders"],
  },
  {
    category: "FinTech & Commerce",
    title: "Reconciliation Workbench",
    summary:
      "Matches transaction records across sources and highlights exceptions for review.",
    features: ["Data import", "Matching rules", "Audit log"],
  },
  {
    category: "Enterprise Systems",
    title: "Inventory and Warehouse Control",
    summary:
      "Stock movements, purchase requests and location tracking in one system.",
    features: ["Stock tracking", "Purchasing", "Alerts"],
  },
  {
    category: "Enterprise Systems",
    title: "Approval Workflow Engine",
    summary:
      "Configurable request and approval chains with a complete decision history.",
    features: ["Custom flows", "Notifications", "History"],
  },
  {
    category: "Enterprise Systems",
    title: "Field Service Dispatch",
    summary:
      "Job assignment, technician schedules and on-site status updates.",
    features: ["Dispatch", "Scheduling", "Mobile views"],
  },
  {
    category: "AI & Automation",
    title: "Document Intake Pipeline",
    summary:
      "Extracts key fields from incoming documents and routes uncertain results to a person.",
    features: ["Extraction", "Human review", "Routing"],
  },
  {
    category: "AI & Automation",
    title: "Internal Knowledge Assistant",
    summary:
      "Answers staff questions from approved company documents and shows its sources.",
    features: ["Search", "Source links", "Access control"],
  },
  {
    category: "AI & Automation",
    title: "Support Triage Automation",
    summary:
      "Classifies incoming requests, suggests replies and assigns them to the right queue.",
    features: ["Classification", "Draft replies", "Queues"],
  },
];

export default function Blueprints() {
  const [active, setActive] = useState("All");

  const countFor = (filter: string) =>
    filter === "All"
      ? PROJECTS.length
      : PROJECTS.filter((p) => p.category === filter).length;

  const visible =
    active === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === active);

  return (
    <div>
      <p className="max-w-2xl text-sm leading-relaxed text-muted">
        These are concept projects that illustrate the systems we can design and
        build. They are not past client engagements.
      </p>

      <div
        role="group"
        aria-label="Filter concept projects by category"
        className="mt-8 flex flex-wrap gap-3"
      >
        {FILTERS.map((filter) => (
          <button
            key={filter}
            type="button"
            aria-pressed={active === filter}
            onClick={() => setActive(filter)}
            className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition-all ${
              active === filter
                ? "border-terracotta bg-terracotta text-white"
                : "border-taupe bg-white text-charcoal hover:border-terracotta hover:text-terracotta"
            }`}
          >
            {filter}
            <span className="font-mono text-[11px] opacity-70">
              {String(countFor(filter)).padStart(2, "0")}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) => (
          <article
            key={project.title}
            className="flex h-full flex-col rounded-2xl border border-taupe bg-white p-7 shadow-[0_8px_30px_-12px_rgba(8,16,31,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-terracotta"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="rounded-full bg-terracotta/10 px-3 py-1 font-mono text-[11px] uppercase text-terracotta">
                Concept
              </span>
              <span className="font-mono text-[11px] text-muted">
                {project.category}
              </span>
            </div>
            <h3 className="mt-6 text-xl font-semibold text-charcoal">
              {project.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {project.summary}
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="rounded-full border border-taupe px-3 py-1 text-xs text-charcoal"
                >
                  {feature}
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="mt-auto inline-flex items-center gap-2 pt-7 text-sm font-medium text-terracotta hover:underline"
            >
              Discuss a similar build <span>&rarr;</span>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}