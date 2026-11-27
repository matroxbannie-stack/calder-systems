import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const caseStudies = [
  {
    slug: "ledgerline-payments-orchestration",
    title: "Ledgerline: Multi-Rail Payments Orchestration",
    clientSector: "FinTech & Payments",
    category: "FinTech & Commerce",
    timeline: "5 months",
    role: "Lead Architect & Hands-On Engineer",
    summary:
      "A double-entry ledger and payment orchestration layer that routes transactions across multiple processors with automatic failover.",
    challenge:
      "The client was reconciling payments across three processors using spreadsheets. Settlement errors were frequent, failed payments were not retried, and auditors could not trace a single transaction end to end.",
    architecture:
      "An append-only double-entry ledger in PostgreSQL, an idempotent payment gateway service with processor adapters, a queue-driven retry and reconciliation engine, and a signed webhook layer. Every state change is written as an immutable event for full audit traceability.",
    deliverables: [
      "Double-entry ledger with immutable event history",
      "Processor adapters with automatic failover routing",
      "Automated daily reconciliation and settlement reports",
      "Signed webhook delivery with replay protection",
      "Operations dashboard for finance and support teams",
    ],
    techStack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Redis", "AWS"],
    metrics: [
      { label: "P99 API Latency", value: "74ms" },
      { label: "Reconciliation Time", value: "-92%" },
      { label: "Payment Success Rate", value: "+4.1%" },
      { label: "Uptime", value: "99.99%" },
    ],
    featured: true,
  },
  {
    slug: "carebridge-secure-records-platform",
    title: "CareBridge: Encrypted Patient Records Platform",
    clientSector: "Healthcare & Compliance",
    category: "Enterprise Systems",
    timeline: "7 months",
    role: "Principal Architect & Security Lead",
    summary:
      "A HIPAA-aligned records and scheduling platform with field-level encryption and complete access audit trails.",
    challenge:
      "A network of clinics relied on disconnected systems. Patient data was exposed to unnecessary internal access, and the organization could not produce an access audit log during a compliance review.",
    architecture:
      "A role-based access layer in front of a PostgreSQL store with field-level encryption, a dedicated audit service recording every read and write, tenant-isolated data boundaries, and an encrypted document pipeline. Infrastructure is defined as code with least-privilege network policies.",
    deliverables: [
      "Field-level encrypted patient record store",
      "Role-based access control with full audit logging",
      "Appointment and scheduling workflows",
      "Compliance evidence export for auditors",
      "Infrastructure as code with hardened network policy",
    ],
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Terraform", "AWS", "OpenTelemetry"],
    metrics: [
      { label: "Audit Coverage", value: "100%" },
      { label: "Records Migrated", value: "1.4M" },
      { label: "Compliance Review", value: "Passed" },
      { label: "Page Load (P95)", value: "1.1s" },
    ],
    featured: true,
  },
  {
    slug: "routewise-logistics-telemetry",
    title: "RouteWise: Real-Time Fleet Telemetry & Dispatch",
    clientSector: "Logistics & Operations",
    category: "Enterprise Systems",
    timeline: "6 months",
    role: "Lead Architect & Backend Engineer",
    summary:
      "A high-throughput telemetry pipeline and dispatch console that cut late deliveries for a regional logistics operator.",
    challenge:
      "Dispatchers worked from location data that was minutes old. Route changes were manual, exceptions were discovered by customers first, and the existing system could not scale with the size of the fleet.",
    architecture:
      "A streaming ingestion service that normalizes vehicle telemetry, a time-series store for position history, a rules engine that raises delivery exceptions early, and a live dispatch console with route re-assignment. Services are stateless and scale horizontally behind a managed queue.",
    deliverables: [
      "Real-time telemetry ingestion pipeline",
      "Exception rules engine with early alerts",
      "Live dispatch console with route re-assignment",
      "Position history and delivery audit trail",
      "Customer-facing delivery status API",
    ],
    techStack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Redis", "AWS"],
    metrics: [],
    featured: false,
  },
];

async function main() {
  for (const study of caseStudies) {
    await prisma.caseStudy.upsert({
      where: { slug: study.slug },
      update: study,
      create: study,
    });
  }

  const count = await prisma.caseStudy.count();
  console.log("");
  console.log("Seed done. Case studies in database: " + count);
  if (count < caseStudies.length) {
    throw new Error("TEST FAIL: expected at least " + caseStudies.length + " case studies");
  }
  console.log("TEST OK");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });