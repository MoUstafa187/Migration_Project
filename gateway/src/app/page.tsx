import HeroSection from "@/components/HeroSection";
import CountryGrid from "@/components/CountryGrid";

export default function HomePage() {
  return (
    <>
      <HeroSection />

      {/* Features Section */}
      <section className="py-20">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Intelligence-Driven Migration
            </h2>
            <p className="text-slate-400 max-w-xl mx-auto">
              Every data point verified from official government portals. Every
              pathway tested against real immigration rules.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: "🎯",
                title: "Visa Match Engine",
                desc: "Input your profile and get ranked visa pathways with probability scores based on real immigration criteria.",
                gradient: "from-blue-500/20 to-blue-600/5",
              },
              {
                icon: "📋",
                title: "Egypt Document Pipeline",
                desc: "Step-by-step guide through Egyptian bureaucracy — Fesh w Tashbeeh, MFA legalization, GAMCA — with costs and locations.",
                gradient: "from-emerald-500/20 to-emerald-600/5",
              },
              {
                icon: "💼",
                title: "Job Opportunity Engine",
                desc: "100+ trades mapped to verified job portals across 19 countries. Direct links to employers hiring internationally.",
                gradient: "from-amber-500/20 to-amber-600/5",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className={`glass-card p-8 bg-gradient-to-br ${feature.gradient}`}
              >
                <span className="text-4xl mb-4 block">{feature.icon}</span>
                <h3 className="text-lg font-bold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Countries Preview */}
      <section className="py-10">
        <div className="section-container">
          <h2 className="text-3xl font-bold text-white mb-2 text-center">
            Explore Immigration Hubs
          </h2>
          <p className="text-slate-400 text-center mb-10 max-w-xl mx-auto">
            19 countries across 4 regions. Each page loaded with verified visa
            data, job portals, and Egypt-specific preparation steps.
          </p>
        </div>
        <CountryGrid />
      </section>
    </>
  );
}
