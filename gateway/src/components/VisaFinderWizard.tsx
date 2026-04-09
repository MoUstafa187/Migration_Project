"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAppStore } from "@/lib/store";
import { getAllProfessions } from "@/lib/data";
import MatchResults from "./MatchResults";

const educationOptions = [
  { value: "phd", label: "PhD / Doctorate" },
  { value: "masters", label: "Master's Degree" },
  { value: "bachelors_stem", label: "Bachelor's (STEM / Medical)" },
  { value: "bachelors", label: "Bachelor's (Other)" },
  { value: "vocational", label: "Vocational / Trade Certificate" },
  { value: "highschool", label: "High School" },
];

const englishOptions = [
  { value: "native", label: "Native / C2" },
  { value: "c1", label: "C1 (IELTS 7.0 - 8.0)" },
  { value: "b2", label: "B2 (IELTS 5.5 - 6.5)" },
  { value: "b1", label: "B1 (IELTS 4.0 - 5.0)" },
  { value: "a2", label: "A2 / A1" },
  { value: "none", label: "None" },
];

export default function VisaFinderWizard() {
  const { profile, setProfile, runMatch, results, hasSearched } = useAppStore();
  const professions = getAllProfessions();
  const [step, setStep] = useState(0);
  const [profSearch, setProfSearch] = useState("");

  const filteredProfs = professions.filter((p) =>
    p.toLowerCase().includes(profSearch.toLowerCase())
  );

  const steps = [
    {
      title: "Your Age",
      subtitle: "Immigration systems weight age heavily.",
      content: (
        <div className="max-w-sm mx-auto">
          <input
            type="range"
            min={18}
            max={60}
            value={profile.age}
            onChange={(e) => setProfile({ age: parseInt(e.target.value) })}
            className="w-full accent-blue-500"
          />
          <div className="text-center mt-4">
            <span className="text-5xl font-bold gradient-text">{profile.age}</span>
            <span className="text-slate-500 ml-2">years old</span>
          </div>
        </div>
      ),
    },
    {
      title: "Education Level",
      subtitle: "Your highest verified qualification.",
      content: (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg mx-auto">
          {educationOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setProfile({ education: opt.value })}
              className={`p-4 rounded-xl text-sm text-left transition-all border ${
                profile.education === opt.value
                  ? "border-blue-500 bg-blue-500/10 text-white"
                  : "border-slate-700/50 text-slate-400 hover:border-slate-600"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      ),
    },
    {
      title: "English Level",
      subtitle: "Your IELTS score or equivalent CEFR level.",
      content: (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg mx-auto">
          {englishOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setProfile({ english: opt.value })}
              className={`p-4 rounded-xl text-sm text-left transition-all border ${
                profile.english === opt.value
                  ? "border-blue-500 bg-blue-500/10 text-white"
                  : "border-slate-700/50 text-slate-400 hover:border-slate-600"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      ),
    },
    {
      title: "Your Profession",
      subtitle: "Select or search your current trade/profession.",
      content: (
        <div className="max-w-lg mx-auto">
          <input
            type="text"
            placeholder="Search professions..."
            value={profSearch}
            onChange={(e) => setProfSearch(e.target.value)}
            className="input-field mb-4"
          />
          <div className="max-h-64 overflow-y-auto space-y-1 pr-2">
            {filteredProfs.slice(0, 30).map((p) => (
              <button
                key={p}
                onClick={() => {
                  setProfile({ profession: p });
                  setProfSearch(p);
                }}
                className={`w-full text-left px-4 py-2.5 rounded-lg text-sm transition-all ${
                  profile.profession === p
                    ? "bg-blue-500/15 text-blue-400 border border-blue-500/30"
                    : "text-slate-400 hover:bg-white/5"
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      ),
    },
    {
      title: "Available Budget",
      subtitle: "Total savings available for migration (in USD equivalent).",
      content: (
        <div className="max-w-sm mx-auto">
          <input
            type="range"
            min={0}
            max={50000}
            step={500}
            value={profile.budget}
            onChange={(e) => setProfile({ budget: parseInt(e.target.value) })}
            className="w-full accent-emerald-500"
          />
          <div className="text-center mt-4">
            <span className="text-5xl font-bold text-emerald-400">
              ${profile.budget.toLocaleString()}
            </span>
            <span className="text-slate-500 ml-2">USD</span>
          </div>
        </div>
      ),
    },
  ];

  const isLast = step === steps.length - 1;

  return (
    <div>
      {/* Progress bar */}
      <div className="flex items-center gap-2 mb-10 max-w-lg mx-auto">
        {steps.map((_, i) => (
          <div key={i} className="flex-1 h-1.5 rounded-full overflow-hidden bg-slate-800">
            <motion.div
              className="h-full rounded-full"
              style={{ background: "linear-gradient(90deg, #3b82f6, #10b981)" }}
              initial={{ width: "0%" }}
              animate={{ width: i <= step ? "100%" : "0%" }}
              transition={{ duration: 0.4 }}
            />
          </div>
        ))}
      </div>

      {/* Step Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -40 }}
          transition={{ duration: 0.3 }}
        >
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-white mb-2">
              {steps[step].title}
            </h2>
            <p className="text-slate-400 text-sm">{steps[step].subtitle}</p>
          </div>
          {steps[step].content}
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex justify-between mt-10 max-w-lg mx-auto">
        <button
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          disabled={step === 0}
          className="btn-secondary text-sm disabled:opacity-30"
        >
          ← Back
        </button>

        {isLast ? (
          <button
            onClick={() => runMatch()}
            disabled={!profile.profession}
            className="btn-primary text-sm disabled:opacity-50"
          >
            🚀 Find My Best Visas
          </button>
        ) : (
          <button
            onClick={() => setStep((s) => Math.min(steps.length - 1, s + 1))}
            className="btn-primary text-sm"
          >
            Next →
          </button>
        )}
      </div>

      {/* Results */}
      {hasSearched && (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mt-16"
        >
          <MatchResults results={results} />
        </motion.div>
      )}
    </div>
  );
}
