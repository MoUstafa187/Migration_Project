"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { countries, getVisasForCountry, getFlagEmoji, getRegionColor, slugify } from "@/lib/data";

export default function CountryGrid() {
  const regions = ["Europe", "Gulf", "Anglo", "Asia"];

  return (
    <section className="py-20">
      <div className="section-container">
        {regions.map((region, ri) => {
          const regionCountries = countries.filter((c) => c.region === region);
          if (regionCountries.length === 0) return null;

          return (
            <div key={region} className="mb-16">
              <motion.h2
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: ri * 0.1 }}
                className="text-2xl font-bold text-white mb-6 flex items-center gap-3"
              >
                <span className={`w-3 h-3 rounded-full bg-gradient-to-r ${getRegionColor(region)}`} />
                {region}
                <span className="text-sm font-normal text-slate-500">({regionCountries.length} countries)</span>
              </motion.h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {regionCountries.map((country, ci) => {
                  const countryVisas = getVisasForCountry(country.name);

                  return (
                    <motion.div
                      key={country.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: ci * 0.04 }}
                    >
                      <Link href={`/countries/${slugify(country.name)}`} className="glass-card-hover p-5 block h-full">
                        <div className="flex items-center gap-3 mb-3">
                          <span className="text-3xl">{country.flag || getFlagEmoji(country.id)}</span>
                          <div>
                            <h3 className="font-semibold text-white">{country.name}</h3>
                            <p className="text-xs text-slate-500">{country.currency}</p>
                          </div>
                        </div>
                        {country.highlight && (
                          <p className="text-[10px] text-amber-400/80 mb-3 leading-relaxed">⚡ {country.highlight}</p>
                        )}
                        <div className="flex items-center gap-2">
                          <span className="badge text-[10px]">
                            {countryVisas.length} visa{countryVisas.length !== 1 && "s"}
                          </span>
                          <span className={`text-[10px] px-2 py-0.5 rounded-full bg-gradient-to-r ${getRegionColor(region)} text-white`}>
                            {region}
                          </span>
                        </div>
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
