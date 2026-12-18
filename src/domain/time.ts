export const MINUTES_IN_DAY = 24 * 60;

export const toMinutes = (time: string): number => {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
};

// Sefer gece yarısından sonra varabilir: 23:30 → 00:05.
export const getMinutesBetween = (start: string, end: string): number =>
  (toMinutes(end) - toMinutes(start) + MINUTES_IN_DAY) % MINUTES_IN_DAY;
