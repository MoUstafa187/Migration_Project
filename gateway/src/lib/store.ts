import { create } from "zustand";
import type { UserProfile, MatchResult } from "./types";
import { calculateMatch } from "./scoring";

interface AppState {
  /* ─── User Profile ─── */
  profile: UserProfile;
  setProfile: (p: Partial<UserProfile>) => void;

  /* ─── Results ─── */
  results: MatchResult[];
  hasSearched: boolean;
  runMatch: () => void;
  clearResults: () => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  profile: {
    age: 28,
    education: "bachelors",
    english: "b2",
    profession: "",
    budget: 5000,
  },
  results: [],
  hasSearched: false,

  setProfile: (partial) =>
    set((s) => ({ profile: { ...s.profile, ...partial } })),

  runMatch: () => {
    const { profile } = get();
    const results = calculateMatch(profile);
    set({ results, hasSearched: true });
  },

  clearResults: () => set({ results: [], hasSearched: false }),
}));
