import type { TimetableRoute } from '../../types/timetable';

const HOUR_MS = 60 * 60 * 1000;

// Şehir Hatları günde bir kez (Raspberry Pi), diğerleri 6 saatte bir yenilenir.
// Bir gün boyunca okunamaması sorundur: Şehir Hatları için bu, tek bir kaçan gece demektir.
const MAX_AGE_HOURS = 24;

export const findStaleRoutes = (routes: TimetableRoute[], now: Date): TimetableRoute[] =>
    routes.filter(({ updatedAt }) => now.getTime() - Date.parse(updatedAt) > MAX_AGE_HOURS * HOUR_MS);
