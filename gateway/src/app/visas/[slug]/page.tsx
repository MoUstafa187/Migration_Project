import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { visas, getVisaBySlug, slugify } from "@/lib/data";

export function generateStaticParams() {
  return visas.map((v) => ({ slug: slugify(v.visa_name) }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const visa = getVisaBySlug(params.slug);
  if (!visa) return { title: "Visa not found" };
  return {
    title: `${visa.visa_name} — ${visa.country} | Al-Mohtaref Global Gateway`,
    description: `Complete 2026 roadmap for ${visa.visa_name} in ${visa.country}. Official requirements, application steps, Egypt-specific preparation, fees, and document checklist.`,
  };
}

export default function VisaDetailPage({ params }: { params: { slug: string } }) {
  const visa = getVisaBySlug(params.slug);
  if (!visa) notFound();

  return (
    <section className="py-20">
      <div className="section-container max-w-4xl">
        <Link href={`/countries/${slugify(visa.country)}`} className="text-sm text-slate-500 hover:text-blue-400 transition-colors mb-6 inline-block">
          ← Back to {visa.country}
        </Link>

        {/* Header Card */}
        <div className="glass-card p-8 mb-8">
          <div className="flex flex-col md:flex-row justify-between gap-4 mb-4">
            <div>
              <span className="badge mb-3">{visa.visa_type}</span>
              <h1 className="text-2xl md:text-3xl font-bold text-white mt-2">{visa.visa_name}</h1>
              <p className="text-slate-400 mt-1">{visa.country}</p>
              {visa.legal_reference && (
                <p className="text-[10px] text-slate-600 mt-2 italic">Legal Basis: {visa.legal_reference}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            <div>
              <p className="text-[10px] uppercase text-slate-500 tracking-wider mb-1">Processing</p>
              <p className="text-sm font-semibold text-white">{visa.processing_time}</p>
            </div>
            <div>
              <p className="text-[10px] uppercase text-slate-500 tracking-wider mb-1">Min Salary</p>
              <p className="text-sm font-semibold text-white">{visa.minimum_salary}</p>
            </div>
            <div>
              <p className="text-[10px] uppercase text-slate-500 tracking-wider mb-1">Min Savings</p>
              <p className="text-sm font-semibold text-emerald-400">{visa.minimum_savings}</p>
            </div>
            {visa.validity && (
              <div>
                <p className="text-[10px] uppercase text-slate-500 tracking-wider mb-1">Validity</p>
                <p className="text-sm font-semibold text-white">{visa.validity}</p>
              </div>
            )}
          </div>

          {visa.work_rights && (
            <div className="mt-4 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
              <p className="text-[10px] uppercase text-emerald-500/70 tracking-wider mb-1">Work Rights</p>
              <p className="text-xs text-emerald-300">{visa.work_rights}</p>
            </div>
          )}

          <div className="mt-4">
            <p className="text-[10px] uppercase text-slate-500 tracking-wider mb-2">Target Professions</p>
            <div className="flex flex-wrap gap-1.5">
              {visa.target_professions.map((p) => (
                <span key={p} className="badge text-[10px]">{p}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Quota Info */}
        {visa.quota_2026 && (
          <div className="glass-card p-6 mb-6 border-l-4 border-l-amber-500/50">
            <h2 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
              <span className="text-amber-400">📊</span> 2026 Quota Information
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <p className="text-[10px] uppercase text-slate-500 tracking-wider">Total Quota</p>
                <p className="text-2xl font-bold text-amber-400">{visa.quota_2026.total.toLocaleString()}</p>
              </div>
              {visa.quota_2026.three_year_cap && (
                <div>
                  <p className="text-[10px] uppercase text-slate-500 tracking-wider">Three-Year Cap</p>
                  <p className="text-sm text-white">{visa.quota_2026.three_year_cap}</p>
                </div>
              )}
            </div>
            {visa.quota_2026.egypt_status && (
              <div className="mt-3 p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                <p className="text-xs text-emerald-400 font-semibold">🇪🇬 {visa.quota_2026.egypt_status}</p>
              </div>
            )}
            {visa.quota_2026.note && (
              <p className="text-xs text-slate-500 mt-2 italic">{visa.quota_2026.note}</p>
            )}
          </div>
        )}

        {/* Click-Day Dates (Italy) */}
        {visa.click_day_dates && visa.click_day_dates.length > 0 && (
          <div className="glass-card p-6 mb-6 border-l-4 border-l-red-500/50">
            <h2 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
              <span className="text-red-400">⏰</span> Click-Day Submission Dates
            </h2>
            <p className="text-xs text-slate-400 mb-4">Applications submitted via ALI Portal at exactly 9:00 AM. Quotas exhausted within minutes.</p>
            <div className="space-y-2">
              {visa.click_day_dates.map((cd, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-red-500/5 border border-red-500/10">
                  <span className="text-sm font-bold text-red-400 w-32 shrink-0">{cd.date}</span>
                  <span className="text-xs text-slate-300">{cd.category}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Points System (Germany Chancenkarte) */}
        {visa.points_system && (
          <div className="glass-card p-6 mb-6 border-l-4 border-l-blue-500/50">
            <h2 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
              <span className="text-blue-400">🧮</span> Points System (Minimum: 6 Points)
            </h2>
            <p className="text-xs text-slate-400 mb-4">{visa.points_system.description}</p>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left py-2 text-[10px] uppercase text-slate-500 tracking-wider">Criterion</th>
                  <th className="text-right py-2 text-[10px] uppercase text-slate-500 tracking-wider">Points</th>
                </tr>
              </thead>
              <tbody>
                {visa.points_system.criteria.map((c, i) => (
                  <tr key={i} className="border-b border-slate-800">
                    <td className="py-2.5 text-xs text-slate-300">{c.criterion}</td>
                    <td className="py-2.5 text-xs text-right font-bold text-blue-400">{c.points}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Fee Structure (UK) */}
        {visa.fee_structure_2026 && visa.fee_structure_2026.length > 0 && (
          <div className="glass-card p-6 mb-6 border-l-4 border-l-purple-500/50">
            <h2 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
              <span className="text-purple-400">💷</span> 2026 Fee Structure (Effective April 8, 2026)
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left py-2 text-[10px] uppercase text-slate-500 tracking-wider">Category</th>
                    <th className="text-right py-2 text-[10px] uppercase text-slate-500 tracking-wider">Pre-April</th>
                    <th className="text-right py-2 text-[10px] uppercase text-slate-500 tracking-wider">Post-April</th>
                  </tr>
                </thead>
                <tbody>
                  {visa.fee_structure_2026.map((f, i) => (
                    <tr key={i} className="border-b border-slate-800">
                      <td className="py-2.5 text-xs text-slate-300">{f.category}</td>
                      <td className="py-2.5 text-xs text-right text-slate-500 line-through">{f.pre_april}</td>
                      <td className="py-2.5 text-xs text-right font-bold text-amber-400">{f.post_april}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Pay Period Compliance (UK) */}
        {visa.pay_period_compliance && (
          <div className="glass-card p-6 mb-6 border-l-4 border-l-red-500/50">
            <h2 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
              <span className="text-red-400">⚠️</span> Critical: Pay-Period Compliance
            </h2>
            <p className="text-sm text-red-300 leading-relaxed">{visa.pay_period_compliance.description}</p>
            <p className="text-[10px] text-slate-500 mt-2 italic">{visa.pay_period_compliance.legal_reference}</p>
          </div>
        )}

        {/* SVP Program (Saudi) */}
        {visa.svp_program && (
          <div className="glass-card p-6 mb-6 border-l-4 border-l-green-500/50">
            <h2 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
              <span className="text-green-400">🔧</span> Skills Verification Program (SVP) — MANDATORY
            </h2>
            <p className="text-xs text-slate-400 mb-4">{visa.svp_program.description}</p>
            <ol className="space-y-2">
              {visa.svp_program.process.map((p, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center text-xs font-bold shrink-0">
                    {i + 1}
                  </span>
                  <span className="text-xs text-slate-300">{p}</span>
                </li>
              ))}
            </ol>
            <p className="text-[10px] text-slate-500 mt-3 italic">Legal Basis: {visa.svp_program.legal_basis}</p>
          </div>
        )}

        {/* Official Requirements */}
        <div className="glass-card p-6 mb-6">
          <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <span className="text-blue-400">📋</span> Official Requirements
          </h2>
          <ol className="space-y-3">
            {visa.official_requirements.map((req, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-lg bg-blue-500/15 text-blue-400 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <span className={`text-sm ${req.startsWith("CRITICAL") || req.startsWith("ONLY") || req.startsWith("DEADLINE") || req.startsWith("MANDATORY") ? "text-amber-300 font-semibold" : "text-slate-300"}`}>
                  {req}
                </span>
              </li>
            ))}
          </ol>
        </div>

        {/* Application Steps */}
        <div className="glass-card p-6 mb-6">
          <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <span className="text-emerald-400">🗺️</span> Step-by-Step Application Roadmap
          </h2>
          <div className="relative">
            <div className="absolute left-3 top-3 bottom-3 w-0.5 bg-gradient-to-b from-emerald-500 to-emerald-800 opacity-30" />
            <ol className="space-y-4">
              {visa.application_steps.map((step, i) => (
                <li key={i} className="flex items-start gap-4 relative pl-8">
                  <span className="absolute left-0 w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs font-bold border border-emerald-500/30">
                    {i + 1}
                  </span>
                  <span className="text-sm text-slate-300">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Egypt-Specific Steps */}
        <div className="glass-card p-6 mb-6 border-l-4 border-l-amber-500/50">
          <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <span className="text-amber-400">🇪🇬</span> Egypt-Specific Preparation
          </h2>
          <ul className="space-y-3">
            {visa.egypt_specific_steps.map((step, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="text-amber-500 mt-1">▸</span>
                <span className={`text-sm ${step.includes("Tarshek") || step.includes("SCAM") ? "text-red-300 font-medium" : "text-slate-300"}`}>
                  {step}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-4">
            <Link href="/egypt-pipeline" className="text-xs text-amber-400 hover:text-amber-300 transition-colors">
              View Full Egypt Document Pipeline →
            </Link>
          </div>
        </div>

        {/* Official Links */}
        <div className="glass-card p-6 mb-6">
          <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <span className="text-blue-400">🔗</span> Official Government Links
          </h2>
          <div className="space-y-2">
            {visa.official_links.map((link) => (
              <a key={link} href={link} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-400 hover:text-blue-300 flex items-center gap-2 transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                {link} <span className="text-slate-600">↗</span>
              </a>
            ))}
          </div>
        </div>

        {/* Job Sources */}
        {visa.job_sources.length > 0 && (
          <div className="glass-card p-6">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <span className="text-emerald-400">💼</span> Where to Find Jobs
            </h2>
            <div className="space-y-2">
              {visa.job_sources.map((source) => (
                <a key={source} href={source} target="_blank" rel="noopener noreferrer" className="text-sm text-emerald-400 hover:text-emerald-300 flex items-center gap-2 transition-colors">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  {source} <span className="text-slate-600">↗</span>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
