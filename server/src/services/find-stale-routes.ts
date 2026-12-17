import type { TimetableRoute } from '../types/timetable';

const HOUR_MS = 60 * 60 * 1000;

// Tarife 6 saatte bir yenilenir. Tek bir başarısız deneme sorun değildir; bir gün boyunca okunamaması sorundur.
const MAX_AGE_HOURS = 24;

export const findStaleRoutes = (routes: TimetableRoute[], now: Date): TimetableRoute[] =>
    routes.filter(({ updatedAt }) => now.getTime() - Date.parse(updatedAt) > MAX_AGE_HOURS * HOUR_MS);
