import countriesRaw from "../../data/countries.json";
import visasRaw from "../../data/visas.json";
import jobsRaw from "../../data/jobs.json";
import pipelineRaw from "../../data/egypt_pipeline.json";
import scoringRaw from "../../data/scoring_logic.json";

import type {
  Country,
  Visa,
  JobCategory,
  PipelineStep,
  ScoringData,
} from "./types";

/* ───── typed exports ───── */
export const countries: Country[] = countriesRaw as Country[];
export const visas: Visa[] = visasRaw as Visa[];
export const jobCategories: JobCategory[] = jobsRaw as JobCategory[];
export const pipelineSteps: PipelineStep[] = pipelineRaw as PipelineStep[];
export const scoringData: ScoringData = scoringRaw as ScoringData;

/* ───── helper: slugify ───── */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/* ───── lookups ───── */
export function getCountryBySlug(slug: string): Country | undefined {
  return countries.find((c) => slugify(c.name) === slug);
}

export function getCountryById(id: string): Country | undefined {
  return countries.find((c) => c.id === id);
}

export function getVisaBySlug(slug: string): Visa | undefined {
  return visas.find((v) => slugify(v.visa_name) === slug);
}

export function getVisasForCountry(countryName: string): Visa[] {
  return visas.filter(
    (v) => v.country.toLowerCase() === countryName.toLowerCase()
  );
}

export function getJobCategoriesForCountry(countryName: string): JobCategory[] {
  return jobCategories.filter((j) =>
    j.target_countries.some(
      (tc) => tc.toLowerCase() === countryName.toLowerCase()
    )
  );
}

/* ───── all professions, flat ───── */
export function getAllProfessions(): string[] {
  const set = new Set<string>();
  jobCategories.forEach((cat) => cat.professions.forEach((p) => set.add(p)));
  return Array.from(set).sort();
}

/* ───── country flag emoji from ISO code ───── */
export function getFlagEmoji(countryCode: string): string {
  const codePoints = countryCode
    .toUpperCase()
    .split("")
    .map((char) => 127397 + char.charCodeAt(0));
  return String.fromCodePoint(...codePoints);
}

/* ───── region icon ───── */
export function getRegionColor(region: string): string {
  const map: Record<string, string> = {
    Europe: "from-blue-500 to-indigo-600",
    Gulf: "from-amber-500 to-orange-600",
    Anglo: "from-emerald-500 to-teal-600",
    Asia: "from-rose-500 to-pink-600",
  };
  return map[region] ?? "from-gray-500 to-gray-600";
}
