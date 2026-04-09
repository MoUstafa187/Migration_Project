import type { Visa, UserProfile, MatchResult } from "./types";
import { visas } from "./data";

/* ───── Age scoring ───── */
function scoreAge(age: number): number {
  if (age >= 18 && age <= 25) return 100;
  if (age <= 32) return 90;
  if (age <= 35) return 80;
  if (age <= 40) return 50;
  if (age <= 45) return 20;
  return 0;
}

/* ───── Education scoring ───── */
function scoreEducation(education: string): number {
  const map: Record<string, number> = {
    phd: 100,
    masters: 90,
    bachelors_stem: 85,
    bachelors: 70,
    vocational: 75,
    highschool: 30,
  };
  return map[education] ?? 30;
}

/* ───── English scoring ───── */
function scoreEnglish(level: string): number {
  const map: Record<string, number> = {
    native: 100,
    c1: 90,
    b2: 70,
    b1: 40,
    a2: 10,
    none: 0,
  };
  return map[level] ?? 0;
}

/* ───── Budget scoring (against a visa) ───── */
function scoreBudget(userBudget: number, visa: Visa): number {
  // Extract a numeric value from the minimum_savings string
  const match = visa.minimum_savings.match(/[\d,.]+/);
  if (!match) return 80; // If no number found (N/A or None), budget is not a barrier
  const required = parseFloat(match[0].replace(/,/g, ""));
  if (isNaN(required) || required === 0) return 80;

  // Convert roughly to USD for comparison
  const ratio = userBudget / required;
  if (ratio >= 1.5) return 100;
  if (ratio >= 1.0) return 80;
  if (ratio >= 0.5) return 40;
  return 0;
}

/* ───── Profession matching ───── */
function scoreProfession(profession: string, visa: Visa): number {
  const profLower = profession.toLowerCase();
  const targeted = visa.target_professions.map((p) => p.toLowerCase());

  // Exact match
  if (targeted.some((t) => t === profLower)) return 100;

  // Partial / category match
  if (targeted.some((t) => profLower.includes(t) || t.includes(profLower)))
    return 80;

  // "All Professions" match
  if (targeted.some((t) => t === "all professions")) return 70;

  // Generic category match
  const categoryMap: Record<string, string[]> = {
    it: [
      "frontend developer",
      "backend developer",
      "full stack developer",
      "data scientist",
      "devops engineer",
      "cloud architect",
      "cybersecurity analyst",
      "network engineer",
      "system administrator",
      "qa engineer",
    ],
    healthcare: [
      "registered nurse",
      "assistant nurse",
      "general practitioner",
      "specialist doctor",
      "pharmacist",
      "dentist",
      "physical therapist",
      "caregiver",
      "lab technician",
    ],
    engineering: [
      "civil engineer",
      "mechanical engineer",
      "electrical engineer",
      "chemical engineer",
      "environmental engineer",
      "petroleum engineer",
      "industrial engineer",
    ],
    trades: [
      "welder",
      "electrician",
      "plumber",
      "carpenter",
      "steel fixer",
      "mason",
      "hvac technician",
      "crane operator",
      "painter",
    ],
    construction: [
      "welder",
      "electrician",
      "plumber",
      "carpenter",
      "steel fixer",
      "mason",
      "scaffolding worker",
      "heavy equipment operator",
    ],
  };

  for (const [category, members] of Object.entries(categoryMap)) {
    if (
      members.includes(profLower) &&
      targeted.some((t) => t.toLowerCase().includes(category))
    ) {
      return 80;
    }
  }

  return 20;
}

/* ───── Main scoring engine ───── */
export function calculateMatch(profile: UserProfile): MatchResult[] {
  const weights = {
    age: 1.5,
    education: 2.0,
    english: 1.8,
    budget: 1.2,
    profession: 2.5,
  };

  const totalWeight =
    weights.age +
    weights.education +
    weights.english +
    weights.budget +
    weights.profession;

  const results: MatchResult[] = visas.map((visa) => {
    const ageScore = scoreAge(profile.age);
    const eduScore = scoreEducation(profile.education);
    const engScore = scoreEnglish(profile.english);
    const budgetScore = scoreBudget(profile.budget, visa);
    const profScore = scoreProfession(profile.profession, visa);

    // Weighted average
    const totalScore = Math.round(
      (ageScore * weights.age +
        eduScore * weights.education +
        engScore * weights.english +
        budgetScore * weights.budget +
        profScore * weights.profession) /
        totalWeight
    );

    // Apply demand factor from visa data
    const adjustedScore = Math.round(
      totalScore * visa.probability_factors.demand
    );

    let probability: "high" | "medium" | "low";
    if (adjustedScore >= 75) probability = "high";
    else if (adjustedScore >= 50) probability = "medium";
    else probability = "low";

    return {
      visa,
      totalScore: adjustedScore,
      breakdown: {
        age: ageScore,
        education: eduScore,
        english: engScore,
        budget: budgetScore,
        profession: profScore,
      },
      probability,
    };
  });

  // Sort by score descending
  results.sort((a, b) => b.totalScore - a.totalScore);
  return results;
}
