import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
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
        <div className="container-grid relative">
          <SectionHeading
            as="h1"
            tone="dark"
            eyebrow="CEO Console"
            title="Project inquiries."
            description="Review incoming briefs, track each one by status and follow up using the reference ID."
          />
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