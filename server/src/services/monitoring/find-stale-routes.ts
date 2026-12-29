import type { TimetableRoute } from '../../types/timetable';

const HOUR_MS = 60 * 60 * 1000;

// Şehir Hatları is refreshed once a day (Raspberry Pi), the others every 6 hours.
// Not being read for a whole day is a problem: for Şehir Hatları that means a single missed night.
const MAX_AGE_HOURS = 24;

export const findStaleRoutes = (routes: TimetableRoute[], now: Date): TimetableRoute[] =>
    routes.filter(({ updatedAt }) => now.getTime() - Date.parse(updatedAt) > MAX_AGE_HOURS * HOUR_MS);
