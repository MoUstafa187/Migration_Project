import type { Metadata } from "next";
import VisaFinderWizard from "@/components/VisaFinderWizard";

export const metadata: Metadata = {
  title: "Visa Finder — Al-Mohtaref Global Gateway",
  description:
    "Input your profile and discover the best legal migration pathways for Egyptian citizens.",
};

export default function VisaFinderPage() {
  return (
    <section className="py-20">
      <div className="section-container max-w-3xl">
        <div className="text-center mb-12">
          <div className="badge mb-4 mx-auto">
            <span className="w-2 h-2 rounded-full bg-blue-400 mr-2 animate-pulse" />
            Migration Match Engine
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Find Your Best Visa
          </h1>
          <p className="text-slate-400 max-w-lg mx-auto">
            Answer 5 questions and our scoring algorithm will rank all available
            visa programs by your probability of success.
          </p>
        </div>

        <VisaFinderWizard />
      </div>
    </section>
  );
}
