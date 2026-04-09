"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type { MatchResult } from "@/lib/types";
import { slugify } from "@/lib/data";

interface Props {
  results: MatchResult[];
}

function probabilityBadge(p: "high" | "medium" | "low") {
  if (p === "high")
    return <span className="badge-success">● High Probability</span>;
  if (p === "medium")
    return <span className="badge-warning">● Medium Probability</span>;
  return <span className="badge">● Low Probability</span>;
}

function ScoreBar({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center gap-3 text-xs">
      <span className="w-20 text-slate-500 shrink-0">{label}</span>
      <div className="flex-1 h-1.5 rounded-full bg-slate-800 overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{
            background:
              value >= 70
                ? "linear-gradient(90deg, #10b981, #34d399)"
                : value >= 40
                ? "linear-gradient(90deg, #f59e0b, #fbbf24)"
                : "linear-gradient(90deg, #ef4444, #f87171)",
          }}
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
      </div>
      <span className="w-8 text-right text-slate-400">{value}</span>
    </div>
  );
}

export default function MatchResults({ results }: Props) {
  const top = results.slice(0, 5);

  return (
    <div>
      <h3 className="text-xl font-bold text-white mb-2 text-center">
        🎯 Your Top Migration Matches
      </h3>
      <p className="text-sm text-slate-500 mb-8 text-center">
        Ranked by compatibility with your profile
      </p>

      <div className="space-y-4">
        {top.map((r, i) => (
          <motion.div
            key={`${r.visa.country}-${r.visa.visa_name}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-6"
          >
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs text-slate-500 font-mono">
                    #{i + 1}
                  </span>
                  {probabilityBadge(r.probability)}
                </div>
                <h4 className="text-lg font-bold text-white">
                  {r.visa.visa_name}
                </h4>
                <p className="text-sm text-slate-400">{r.visa.country}</p>
              </div>

              <div className="flex items-center gap-3">
                <div className="text-center">
                  <div
                    className={`text-3xl font-extrabold ${
                      r.probability === "high"
                        ? "text-emerald-400"
                        : r.probability === "medium"
                        ? "text-amber-400"
                        : "text-slate-400"
                    }`}
                  >
                    {r.totalScore}
                  </div>
                  <span className="text-[10px] text-slate-500 uppercase tracking-wider">
                    Score
                  </span>
                </div>
              </div>
            </div>

            {/* Score breakdown */}
            <div className="space-y-2 mb-4">
              <ScoreBar label="Age" value={r.breakdown.age} />
              <ScoreBar label="Education" value={r.breakdown.education} />
              <ScoreBar label="English" value={r.breakdown.english} />
              <ScoreBar label="Budget" value={r.breakdown.budget} />
              <ScoreBar label="Profession" value={r.breakdown.profession} />
            </div>

            {/* Quick info */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-4">
              <div className="text-xs">
                <span className="text-slate-500">Processing: </span>
                <span className="text-white">{r.visa.processing_time}</span>
              </div>
              <div className="text-xs">
                <span className="text-slate-500">Type: </span>
                <span className="text-white">{r.visa.visa_type}</span>
              </div>
              <div className="text-xs">
                <span className="text-slate-500">Min Savings: </span>
                <span className="text-white">{r.visa.minimum_savings}</span>
              </div>
            </div>

            {/* CTA */}
            <div className="flex gap-3">
              <Link
                href={`/visas/${slugify(r.visa.visa_name)}`}
                className="btn-primary text-xs !px-4 !py-2"
              >
                View Full Roadmap →
              </Link>
              <Link
                href={`/countries/${slugify(r.visa.country)}`}
                className="btn-secondary text-xs !px-4 !py-2"
              >
                Country Hub
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
