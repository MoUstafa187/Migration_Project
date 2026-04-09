import type { Metadata } from "next";
import PipelineTimeline from "@/components/PipelineTimeline";

export const metadata: Metadata = {
  title: "Egypt Document Pipeline — Al-Mohtaref Global Gateway",
  description:
    "Step-by-step guide through Egyptian bureaucracy for migration. Passport, military permit, Fesh w Tashbeeh, MFA legalization, and more.",
};

export default function EgyptPipelinePage() {
  return (
    <section className="py-20">
      <div className="section-container max-w-3xl">
        <div className="text-center mb-12">
          <div className="badge mb-4 mx-auto">
            🇪🇬 Egypt Migration Pipeline
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Document Preparation Roadmap
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto">
            The complete Egyptian bureaucratic pipeline you must complete before
            any international migration. Exact locations, costs, and processing
            times in Cairo.
          </p>
        </div>

        <PipelineTimeline />
      </div>
    </section>
  );
}
