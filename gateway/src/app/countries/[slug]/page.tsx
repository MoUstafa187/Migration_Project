import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import {
  countries, getCountryBySlug, getVisasForCountry,
  getJobCategoriesForCountry, getFlagEmoji, getRegionColor, slugify,
} from "@/lib/data";

export function generateStaticParams() {
  return countries.map((c) => ({ slug: slugify(c.name) }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const country = getCountryBySlug(params.slug);
  if (!country) return { title: "Country not found" };
  return {
    title: `${country.name} Immigration Hub — Al-Mohtaref Global Gateway`,
    description: `2026 verified visa pathways, job opportunities, and migration requirements for Egyptian citizens moving to ${country.name}. ${country.highlight || ""}`,
  };
}

export default function CountryDetailPage({ params }: { params: { slug: string } }) {
  const country = getCountryBySlug(params.slug);
  if (!country) notFound();

  const countryVisas = getVisasForCountry(country.name);
  const jobCats = getJobCategoriesForCountry(country.name);

  return (
    <section className="py-20">
      <div className="section-container max-w-5xl">
        {/* Header */}
        <div className="mb-12">
          <Link href="/countries" className="text-sm text-slate-500 hover:text-blue-400 transition-colors mb-4 inline-block">
            ← Back to Countries
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="text-5xl">{country.flag || getFlagEmoji(country.id)}</span>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-white">{country.name}</h1>
              <div className="flex flex-wrap items-center gap-2 mt-2">
                <span className={`text-xs px-3 py-1 rounded-full bg-gradient-to-r ${getRegionColor(country.region)} text-white`}>
                  {country.region}
                </span>
                <span className="text-xs text-slate-500">Currency: {country.currency}</span>
              </div>
              {country.highlight && (
                <p className="text-sm text-amber-400 mt-2">⚡ {country.highlight}</p>
              )}
            </div>
          </div>
        </div>

        {/* Visa Programs */}
        <div className="mb-16">
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-500" />
            Available Visa Programs ({countryVisas.length})
          </h2>

          {countryVisas.length === 0 ? (
            <div className="glass-card p-8 text-center">
              <p className="text-slate-400">No specific visa programs documented yet for {country.name}. Check back as we expand our 2026 database.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {countryVisas.map((visa) => (
                <Link key={visa.visa_name} href={`/visas/${slugify(visa.visa_name)}`} className="glass-card-hover p-6 block">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="badge text-[10px]">{visa.visa_type}</span>
                        {visa.legal_reference && (
                          <span className="text-[9px] text-slate-600 italic">{visa.legal_reference.slice(0, 50)}...</span>
                        )}
                      </div>
                      <h3 className="text-lg font-bold text-white">{visa.visa_name}</h3>
                      <p className="text-sm text-slate-400 mt-1">
                        Processing: {visa.processing_time}
                        {visa.validity && <> · Validity: {visa.validity}</>}
                      </p>
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {visa.target_professions.slice(0, 6).map((p) => (
                          <span key={p} className="badge text-[10px]">{p}</span>
                        ))}
                        {visa.target_professions.length > 6 && (
                          <span className="text-[10px] text-slate-500">+{visa.target_professions.length - 6} more</span>
                        )}
                      </div>
                      {/* Show quota badge if available */}
                      {visa.quota_2026 && (
                        <div className="mt-2">
                          <span className="badge-warning text-[10px]">
                            📊 2026 Quota: {visa.quota_2026.total.toLocaleString()}
                            {visa.quota_2026.egypt_status && ` — ${visa.quota_2026.egypt_status}`}
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-xs text-slate-500 mb-1">Min Savings</p>
                      <p className="text-sm font-semibold text-emerald-400">{visa.minimum_savings}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Job Categories */}
        <div className="mb-16">
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            In-Demand Job Categories ({jobCats.length})
          </h2>

          {jobCats.length === 0 ? (
            <div className="glass-card p-8 text-center">
              <p className="text-slate-400">No job categories mapped for {country.name} yet.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {jobCats.map((cat) => (
                <div key={cat.category} className="glass-card p-5">
                  <h3 className="text-base font-bold text-white mb-3">{cat.category}</h3>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {cat.professions.slice(0, 6).map((p) => (
                      <span key={p} className="badge text-[10px]">{p}</span>
                    ))}
                    {cat.professions.length > 6 && (
                      <span className="text-[10px] text-slate-500">+{cat.professions.length - 6} more</span>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    {cat.job_portals.slice(0, 3).map((portal) => {
                      const urlMatch = portal.match(/^(https?:\/\/[^\s]+)/);
                      const url = urlMatch ? urlMatch[1] : "#";
                      return (
                        <a key={portal} href={url} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1.5 transition-colors">
                          <span className="w-1 h-1 rounded-full bg-blue-500" />{portal}<span className="text-slate-600">↗</span>
                        </a>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Official links */}
        {countryVisas.length > 0 && (
          <div>
            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              Official Government Links
            </h2>
            <div className="glass-card p-6">
              <div className="space-y-3">
                {Array.from(new Set(countryVisas.flatMap((v) => v.official_links))).map((link) => (
                  <a key={link} href={link} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-400 hover:text-blue-300 flex items-center gap-2 transition-colors">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />{link}<span className="text-slate-600">↗</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
