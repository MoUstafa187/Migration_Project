import type { Metadata } from "next";
import JobEngine from "@/components/JobEngine";

export const metadata: Metadata = {
  title: "Job Opportunity Engine — Al-Mohtaref Global Gateway",
  description:
    "100+ professions mapped to real job portals across 19 countries. Find verified international job opportunities for Egyptian workers.",
};

export default function JobsPage() {
  return (
    <section className="py-20">
      <div className="section-container">
        <div className="text-center mb-12">
          <div className="badge mb-4 mx-auto">💼 Job Opportunity Engine</div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Find Real Job Opportunities
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto">
            100+ professions across Construction, IT, Healthcare, Engineering,
            Hospitality, and more — mapped to verified international job portals
            with direct links.
          </p>
        </div>

        <JobEngine />
      </div>
    </section>
  );
}
