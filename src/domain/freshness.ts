const DAY_MS = 24 * 60 * 60 * 1000;
const MAX_FRESH_DAYS = 3;

// Tarife günde 4 kez yenilenir; günlerdir yenilenmediyse saatler değişmiş olabilir.
export const getStaleDays = (updatedAt: Date, now: Date): number | null => {
  const days = Math.floor((now.getTime() - updatedAt.getTime()) / DAY_MS);
  return days >= MAX_FRESH_DAYS ? days : null;
};
