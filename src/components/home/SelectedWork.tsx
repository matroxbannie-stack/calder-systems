import Link from "next/link";
import { db } from "@/lib/db";
import { metricSchema } from "@/lib/validations/case-study";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import WorkCard from "@/components/home/WorkCard";

async function getFeatured() {
  try {
    return await db.caseStudy.findMany({
      where: { featured: true },
      orderBy: { createdAt: "desc" },
      take: 3,
    });
  } catch {
    return [];
  }
}

function readMetrics(value: unknown) {
  const parsed = metricSchema.array().safeParse(value);
  return parsed.success ? parsed.data.slice(0, 2) : [];
}

export default async function SelectedWork() {
  const items = await getFeatured();

  if (items.length === 0) {
    return null;
  }

  return (
    <section className="relative overflow-hidden border-b border-taupe bg-alabaster py-20 lg:py-28">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-50" />
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-terracotta/15 blur-[140px]" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-sage/15 blur-[140px]" />

      <div className="container-grid relative">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <SectionHeading
              eyebrow="Selected Work"
              title="Systems delivered, with the numbers to show for it."
              description="Representative engagements, each led directly by the CEO."
            />
          </div>
          <Reveal>
            <Link
              href="/work"
              className="group inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-3 text-sm font-medium text-white shadow-[0_10px_30px_-8px_rgba(37,99,235,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-terracotta-dark"
            >
              View all work
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                &rarr;
              </span>
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {items.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.08} className="h-full">
              <WorkCard
                slug={item.slug}
                category={item.category}
                title={item.title}
                clientSector={item.clientSector}
                summary={item.summary}
                metrics={readMetrics(item.metrics)}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}