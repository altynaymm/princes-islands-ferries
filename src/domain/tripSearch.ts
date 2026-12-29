import type { Journey } from "./journey";
import { toServiceMinutes } from "./serviceDay";
import { getMinutesBetween } from "./time";
import type { TimetableRoute, TimetableTrip } from "./timetable";
import type { RunDay, Trip, TripSearch, TripStop } from "./trip";

const DAY_ORDER: readonly RunDay[] = ["weekday", "saturday", "holiday"];

// On the ring line the same pier appears twice (Bostancı → … → Bostancı),
// so the stop to get off at is searched for only after the boarding stop.
const findLeg = (stops: TripStop[], { from, to }: Journey) => {
  for (const [fromIndex, stop] of stops.entries()) {
    if (stop.station !== from || !stop.time) continue;
    const toIndex = stops.findIndex((next, index) => index > fromIndex && next.station === to);
    if (toIndex !== -1) return { fromIndex, toIndex, departureTime: stop.time };
  }
  return null;
};

const createTrip = (
  { provider, lineName }: TimetableRoute,
  { runDays, stops }: TimetableTrip,
  journey: Journey,
): Trip | null => {
  const leg = findLeg(stops, journey);
  if (!leg) return null;

  const { time: arrivalTime, isEstimated = false } = stops[leg.toIndex];

  return {
    ...leg,
    id: [provider, leg.departureTime, arrivalTime].join("|"),
    provider,
    lineName,
    runDays,
    stops,
    arrivalTime,
    isArrivalEstimated: isEstimated,
    durationMinutes: arrivalTime ? getMinutesBetween(leg.departureTime, arrivalTime) : undefined,
  };
};

// The same trip can appear in several days' or lines' timetables: show it once, with all its days.
const mergeDuplicates = (trips: Trip[]): Trip[] => {
  const unique = new Map<string, Trip>();

  trips.forEach((trip) => {
    const days = [...(unique.get(trip.id)?.runDays ?? []), ...trip.runDays];
    unique.set(trip.id, {
      ...(unique.get(trip.id) ?? trip),
      runDays: DAY_ORDER.filter((day) => days.includes(day)),
    });
  });

  return [...unique.values()];
};

const byDeparture = (a: Trip, b: Trip): number =>
  toServiceMinutes(a.departureTime) - toServiceMinutes(b.departureTime);

export const searchTrips = (routes: TimetableRoute[], journey: Journey): TripSearch => {
  const matches = routes.flatMap((route) =>
    route.trips.flatMap((timetableTrip) => {
      const trip = createTrip(route, timetableTrip, journey);
      return trip ? [{ trip, updatedAt: route.updatedAt }] : [];
    }),
  );
  const trips = mergeDuplicates(matches.map(({ trip }) => trip));
  const updateDates = matches.map(({ updatedAt }) => updatedAt).sort();

  return {
    trips: trips.sort(byDeparture),
    // Date of the oldest timetable in the result: the whole list is at least this fresh.
    updatedAt: updateDates[0] ?? null,
  };
};
