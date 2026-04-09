import type { Metadata } from "next";
import CountryGrid from "@/components/CountryGrid";

export const metadata: Metadata = {
  title: "Immigration Hubs — Al-Mohtaref Global Gateway",
  description:
    "Explore 19 countries across Europe, Gulf, Anglo-sphere, and Asia with verified visa pathways for Egyptian citizens.",
};

export default function CountriesPage() {
  return (
    <section className="py-20">
      <div className="section-container">
        <div className="text-center mb-12">
          <div className="badge mb-4 mx-auto">🌍 19 Countries</div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Immigration Hubs
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto">
            Every country page is loaded with verified visa programs, official
            links, salary data, and Egypt-specific preparation steps.
          </p>
        </div>
      </div>
      <CountryGrid />
    </section>
  );
}
