import { toMinutes } from "./time";
import type { Provider, RunDay, Trip } from "./trip";

export type DaySchedule = {
  past: Trip[];
  next: Trip | null;
  upcoming: Trip[];
};

type CurrentTime = {
  runDay: RunDay;
  minutes: number;
};

const runsOn = (trip: Trip, runDay: RunDay): boolean => trip.runDays.includes(runDay);

export const filterByProvider = (trips: Trip[], provider: Provider | null): Trip[] =>
  provider === null ? trips : trips.filter((trip) => trip.provider === provider);

export const getProviders = (trips: Trip[]): Provider[] => [
  ...new Set(trips.map((trip) => trip.provider)),
];

export const getFirstTrip = (trips: Trip[], runDay: RunDay): Trip | null =>
  trips.find((trip) => runsOn(trip, runDay)) ?? null;

// Seferler kalkış saatine göre sıralı gelir.
export const splitByTime = (trips: Trip[], { runDay, minutes }: CurrentTime): DaySchedule => {
  const hasDeparted = (trip: Trip) =>
    runsOn(trip, runDay) && toMinutes(trip.departureTime) < minutes;

  const past = trips.filter(hasDeparted);
  const remaining = trips.filter((trip) => !hasDeparted(trip));
  const next = getFirstTrip(remaining, runDay);

  return { past, next, upcoming: remaining.filter((trip) => trip !== next) };
};
