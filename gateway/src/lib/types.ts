/* ───────── Visa ───────── */
export interface ProbabilityFactors {
  demand: number;
  budget_barrier: number;
  language_barrier: number;
}

export interface ClickDayDate {
  date: string;
  category: string;
}

export interface FeeEntry {
  category: string;
  pre_april?: string;
  post_april?: string;
  fee?: string;
}

export interface QuotaInfo {
  total: number;
  three_year_cap?: string;
  egypt_status?: string;
  note?: string;
}

export interface SVPProgram {
  description: string;
  process: string[];
  legal_basis: string;
}

export interface PayPeriodCompliance {
  description: string;
  legal_reference: string;
}

export interface PointsSystem {
  description: string;
  criteria: Array<{ criterion: string; points: string | number }>;
}

export interface Visa {
  country: string;
  visa_name: string;
  visa_type: string;
  target_professions: string[];
  minimum_salary: string;
  minimum_savings: string;
  processing_time: string;
  validity?: string;
  work_rights?: string;
  official_requirements: string[];
  application_steps: string[];
  egypt_specific_steps: string[];
  official_links: string[];
  job_sources: string[];
  probability_factors: ProbabilityFactors;
  legal_reference?: string;
  /* Extended 2026 fields */
  points_system?: PointsSystem;
  fee_structure_2026?: FeeEntry[];
  pay_period_compliance?: PayPeriodCompliance;
  click_day_dates?: ClickDayDate[];
  quota_2026?: QuotaInfo;
  svp_program?: SVPProgram;
}

/* ───────── Country ───────── */
export interface Country {
  id: string;
  name: string;
  region: string;
  currency: string;
  flag?: string;
  highlight?: string;
}

/* ───────── Jobs ───────── */
export interface JobCategory {
  category: string;
  professions: string[];
  target_countries: string[];
  job_portals: string[];
}

/* ───────── Egypt Pipeline ───────── */
export interface ConditionalRoute {
  condition: string;
  action: string;
  location?: string;
  portal?: string;
  required_documents?: string[];
  note?: string;
}

export interface PipelineStep {
  step_id: number;
  step_name: string;
  icon?: string;
  description: string;
  location: string;
  estimated_cost_egp: number;
  processing_time_days: string;
  dependencies: string[];
  post_actions: string[];
  warnings?: string[];
  notes?: string[];
  conditional_routes?: ConditionalRoute[];
  regional_offices?: string[];
  uae_digital_route?: {
    description: string;
    portal: string;
  };
}

/* ───────── Scoring ───────── */
export interface ScoringLevel {
  range?: string;
  level?: string;
  condition?: string;
  key?: string;
  points: number;
}

export interface ScoringParameter {
  weight: number;
  description: string;
  logic: ScoringLevel[];
}

export interface MatchingRoute {
  profile: string;
  destinations: string[];
  priority: string;
  note?: string;
}

export interface ScoringData {
  scoring_parameters: {
    age_score: ScoringParameter;
    education_score: ScoringParameter;
    english_score: ScoringParameter;
    budget_score: ScoringParameter;
    profession_score: ScoringParameter;
    bilateral_agreement_score: ScoringParameter;
  };
  matching_protocol?: {
    description: string;
    routes: MatchingRoute[];
  };
  overall_probability: {
    calculation: string;
    thresholds: {
      high_probability: string;
      medium_probability: string;
      low_probability: string;
    };
  };
  pre_flight_check?: {
    description: string;
    checks: string[];
    hard_stop: string;
  };
}

/* ───────── User Profile (input) ───────── */
export interface UserProfile {
  age: number;
  education: string;
  english: string;
  profession: string;
  budget: number;
}

/* ───────── Match Result ───────── */
export interface MatchResult {
  visa: Visa;
  totalScore: number;
  breakdown: {
    age: number;
    education: number;
    english: number;
    budget: number;
    profession: number;
  };
  probability: "high" | "medium" | "low";
}
