import type { Journey } from "@/domain/journey";

const STORAGE_KEY = "recent-journeys";

export const loadRecentJourneys = (): Journey[] => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

export const saveRecentJourneys = (journeys: Journey[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(journeys));
  } catch {
    // If it can't be saved, recent journeys don't show on the home page; search still works.
  }
};
