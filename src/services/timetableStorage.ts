import type { TimetableRoute } from "@/domain/timetable";

// Bump the version if the timetable format changes: the old copy isn't read and a new one is downloaded.
const STORAGE_KEY = "timetable-v1";

// Storage can fail in a private tab or when full; the app works without it too.
export const loadTimetable = (): TimetableRoute[] | null => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
};

export const saveTimetable = (routes: TimetableRoute[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(routes));
  } catch {
    // If it can't be saved, it's downloaded again on the next launch.
  }
};
