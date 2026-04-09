"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { jobCategories, getAllProfessions } from "@/lib/data";

export default function JobEngine() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredCategories = jobCategories.filter((cat) => {
    if (searchTerm) {
      return (
        cat.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cat.professions.some((p) =>
          p.toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }
    return true;
  });

  return (
    <div>
      {/* Profession Search */}
      <div className="max-w-xl mx-auto mb-10">
        <input
          type="text"
          placeholder="Search professions or categories (e.g. Welder, IT, Healthcare)..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="input-field text-center"
        />
      </div>

      {/* Category cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredCategories.map((cat, i) => {
          const isOpen = selectedCategory === cat.category;

          return (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="glass-card overflow-hidden"
            >
              {/* Header */}
              <button
                onClick={() =>
                  setSelectedCategory(isOpen ? null : cat.category)
                }
                className="w-full p-5 flex items-center justify-between text-left hover:bg-white/[0.02] transition-colors"
              >
                <div>
                  <h3 className="text-base font-bold text-white">
                    {cat.category}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    {cat.professions.length} professions · {cat.target_countries.length} countries
                  </p>
                </div>
                <motion.span
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  className="text-slate-400 text-lg"
                >
                  ▾
                </motion.span>
              </button>

              {/* Expandable content */}
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 border-t" style={{ borderColor: "var(--glass-border)" }}>
                      {/* Professions */}
                      <div className="mt-4 mb-4">
                        <p className="text-xs text-slate-500 mb-2 uppercase tracking-wider">
                          Professions
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {cat.professions.map((p) => (
                            <span key={p} className="badge text-[10px]">
                              {p}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Target Countries */}
                      <div className="mb-4">
                        <p className="text-xs text-slate-500 mb-2 uppercase tracking-wider">
                          Target Countries
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {cat.target_countries.map((c) => (
                            <span key={c} className="badge-success text-[10px]">
                              {c}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Job Portals */}
                      <div>
                        <p className="text-xs text-slate-500 mb-2 uppercase tracking-wider">
                          Job Portals
                        </p>
                        <div className="space-y-2">
                          {cat.job_portals.map((portal) => {
                            const urlMatch = portal.match(
                              /^(https?:\/\/[^\s]+)/
                            );
                            const url = urlMatch ? urlMatch[1] : portal;
                            const label = portal;

                            return (
                              <a
                                key={portal}
                                href={url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 text-xs text-blue-400 hover:text-blue-300 transition-colors group"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 group-hover:bg-blue-400" />
                                {label}
                                <span className="text-slate-600">↗</span>
                              </a>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
