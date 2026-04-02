import type { NormalizedSchedule } from "../types/schedule";

export type FlatTrip = {
  departureTime: string;
  arrivalTime: string | null;
  duration: string | null;
  stopsCount: number;
  provider: string;
  isSpecial: boolean;
};

export type GroupedSchedule = {
  period: "morning" | "afternoon" | "evening";
  label: string;
  trips: FlatTrip[];
};

const timeToMinutes = (time: string): number => {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
};

const formatDuration = (minutes: number): string => {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m} мин`;
  return `${h} ч ${m.toString().padStart(2, "0")} мин`;
};

const getPeriod = (
  time: string
): "morning" | "afternoon" | "evening" => {
  const minutes = timeToMinutes(time);
  if (minutes < 12 * 60) return "morning";
  if (minutes < 17 * 60) return "afternoon";
  return "evening";
};

const PERIOD_LABELS: Record<string, string> = {
  morning: "УТРО",
  afternoon: "ДЕНЬ",
  evening: "ВЕЧЕР",
};

const PROVIDER_NAMES: Record<string, string> = {
  sehirhatlari: "Şehir Hatları",
  "prens-tur": "Prenstur",
  mavimarmara: "Mavi Marmara",
};

export const filterAndGroupTrips = (
  schedules: NormalizedSchedule[],
  from: string,
  to: string
): GroupedSchedule[] => {
  if (!from || !to || from === to) return [];

  const flatTrips: FlatTrip[] = [];
  const seenKeys = new Set<string>();

  schedules.forEach((schedule) => {
    schedule.days.forEach((day) => {
      day.trips.forEach((trip) => {
        const fromIndex = trip.stops.findIndex((s) => s.station === from);
        const toIndex = trip.stops.findIndex((s) => s.station === to);
        if (fromIndex === -1 || toIndex === -1 || fromIndex >= toIndex) return;

        const departureTime = trip.stops[fromIndex].time;
        if (!departureTime) return;

        const key = `${departureTime}-${schedule.provider}`;
        if (seenKeys.has(key)) return;
        seenKeys.add(key);

        const arrivalTime = trip.stops[toIndex].time ?? null;
        let duration: string | null = null;
        if (arrivalTime) {
          const diff =
            timeToMinutes(arrivalTime) - timeToMinutes(departureTime);
          if (diff > 0) duration = formatDuration(diff);
        }

        flatTrips.push({
          departureTime,
          arrivalTime,
          duration,
          stopsCount: toIndex - fromIndex,
          provider: PROVIDER_NAMES[schedule.provider] ?? schedule.provider,
          isSpecial: trip.isSpecial ?? false,
        });
      });
    });
  });

  flatTrips.sort(
    (a, b) => timeToMinutes(a.departureTime) - timeToMinutes(b.departureTime)
  );

  const groups: Record<string, FlatTrip[]> = {
    morning: [],
    afternoon: [],
    evening: [],
  };

  flatTrips.forEach((trip) => {
    groups[getPeriod(trip.departureTime)].push(trip);
  });

  return (["morning", "afternoon", "evening"] as const)
    .filter((period) => groups[period].length > 0)
    .map((period) => ({
      period,
      label: PERIOD_LABELS[period],
      trips: groups[period],
    }));
};
