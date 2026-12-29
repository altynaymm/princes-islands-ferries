const DAY_MS = 24 * 60 * 60 * 1000;
const MAX_FRESH_DAYS = 3;

// The timetable is refreshed 4 times a day; if it hasn't been for days, the times may have changed.
export const getStaleDays = (updatedAt: Date, now: Date): number | null => {
  const days = Math.floor((now.getTime() - updatedAt.getTime()) / DAY_MS);
  return days >= MAX_FRESH_DAYS ? days : null;
};
