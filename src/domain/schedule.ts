import { getServiceTime, toServiceMinutes } from "./serviceDay";
import { MINUTES_IN_DAY } from "./time";
import type { Trip } from "./trip";

export type UpcomingTrip = {
  trip: Trip;
  waitMinutes: number;
};

// Some lines don't run every day; with a holiday the gap can be over a week.
const DAYS_TO_SEARCH = 14;

// Trips come sorted by departure time.
const getTripsOfDay = (trips: Trip[], date: Date, daysAhead: number): UpcomingTrip[] => {
  const { runDay, minutes } = getServiceTime(date, daysAhead);

  return trips
    .filter((trip) => trip.runDays.includes(runDay))
    .map((trip) => ({ trip, waitMinutes: toServiceMinutes(trip.departureTime) - minutes }))
    .filter(({ waitMinutes }) => waitMinutes >= 0);
};

// Goes round once, from the next trip until the same time the next day.
// Each day is added with its own timetable: Sunday trips follow Saturday night.
export const getUpcomingTrips = (trips: Trip[], date: Date): UpcomingTrip[] => {
  const upcoming = Array.from({ length: DAYS_TO_SEARCH }, (_, day) =>
    getTripsOfDay(trips, date, day),
  ).flat();

  return upcoming.filter(
    ({ waitMinutes }) => waitMinutes < upcoming[0].waitMinutes + MINUTES_IN_DAY,
  );
};
