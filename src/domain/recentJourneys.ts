import { isSameJourney, type Journey } from "./journey";
import { getUpcomingTrips, type UpcomingTrip } from "./schedule";
import type { TimetableRoute } from "./timetable";
import { searchTrips } from "./tripSearch";

export type RecentJourney = UpcomingTrip & {
  journey: Journey;
};

const MAX_RECENT = 3;

export const addRecentJourney = (recent: Journey[], journey: Journey): Journey[] =>
  [journey, ...recent.filter((other) => !isSameJourney(other, journey))].slice(0, MAX_RECENT);

// Tarifeden kalkmış bir yolculuğun sıradaki seferi yoktur; listede gösterilmez.
export const getRecentJourneys = (
  journeys: Journey[],
  routes: TimetableRoute[],
  date: Date,
): RecentJourney[] =>
  journeys.flatMap((journey) => {
    const [next] = getUpcomingTrips(searchTrips(routes, journey).trips, date);
    return next ? [{ journey, ...next }] : [];
  });
