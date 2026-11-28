import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import AdminConsole from "@/components/admin/AdminConsole";

export const metadata: Metadata = {
  title: "CEO Console",
  description: "Private console for reviewing project inquiries.",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-pine bg-linear-to-b from-midnight via-[#0A1530] to-midnight py-16 lg:py-24">
        <div className="bg-grid-dark pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute -left-24 top-0 h-96 w-96 rounded-full bg-terracotta/30 blur-[140px]" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-sage/30 blur-[140px]" />

        <div className="container-grid relative flex items-center justify-between gap-12">
          <Reveal className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#60A5FA]">
              CEO Console
            </p>
            <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight text-cream md:text-5xl">
              Welcome,
              <span className="block bg-linear-to-r from-[#60A5FA] to-[#2DD4BF] bg-clip-text pb-2 text-transparent">
                Chaudhry Hassan Ali.
              </span>
            </h1>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-widest text-cream/60">
              CEO &amp; CTO &middot; Calder Systems
            </p>
            <p className="mt-6 text-base leading-relaxed text-cream/70">
              Review incoming briefs, track each one by status and follow up
              using the reference ID.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="hidden shrink-0 lg:block">
            <div className="group relative w-80 overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-[#60A5FA]/60 hover:shadow-[0_24px_55px_-16px_rgba(96,165,250,0.5)]">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-linear-to-r from-transparent via-[#60A5FA] to-[#2DD4BF] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              <div className="relative mx-auto flex h-32 w-32 items-center justify-center">
                <span
                  aria-hidden="true"
                  className="absolute inset-0 animate-[spin_20s_linear_infinite] rounded-full border border-dashed border-[#60A5FA]/60 motion-reduce:animate-none"
                />
                <span className="flex h-24 w-24 items-center justify-center rounded-full bg-linear-to-br from-[#60A5FA] to-[#2DD4BF] p-[3px]">
                  <span className="flex h-full w-full items-center justify-center rounded-full bg-[#0B1D39] font-mono text-2xl font-semibold tracking-widest text-white">
                    CHA
                  </span>
                </span>
              </div>
              <p className="mt-5 text-lg font-semibold text-cream">
                Chaudhry Hassan Ali
              </p>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-widest text-[#60A5FA]">
                CEO &amp; CTO
              </p>
              <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 font-mono text-[10px] uppercase tracking-widest text-cream/70">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#2DD4BF] motion-reduce:animate-none" />
                Private console
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative min-h-[60vh] overflow-hidden bg-alabaster py-14 lg:py-20">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-50" />
        <div className="pointer-events-none absolute -left-24 top-20 h-80 w-80 rounded-full bg-terracotta/15 blur-[140px]" />
        <div className="pointer-events-none absolute -right-24 bottom-20 h-80 w-80 rounded-full bg-sage/15 blur-[140px]" />

        <div className="container-grid relative">
          <AdminConsole />
        </div>
      </section>
    </>
  );
}