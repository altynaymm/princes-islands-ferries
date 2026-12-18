import { getServiceTime, toServiceMinutes } from "./serviceDay";
import { MINUTES_IN_DAY } from "./time";
import type { Trip } from "./trip";

export type UpcomingTrip = {
  trip: Trip;
  waitMinutes: number;
};

// Bazı hatlar her gün çalışmaz; bayram tatiliyle birlikte ara bir haftayı geçebilir.
const DAYS_TO_SEARCH = 14;

// Seferler kalkış saatine göre sıralı gelir.
const getTripsOfDay = (trips: Trip[], date: Date, daysAhead: number): UpcomingTrip[] => {
  const { runDay, minutes } = getServiceTime(date, daysAhead);

  return trips
    .filter((trip) => trip.runDays.includes(runDay))
    .map((trip) => ({ trip, waitMinutes: toServiceMinutes(trip.departureTime) - minutes }))
    .filter(({ waitMinutes }) => waitMinutes >= 0);
};

// Sıradaki seferden başlayıp ertesi gün aynı saate kadar bir tur döner.
// Her gün kendi tarifesiyle eklenir: cumartesi gecesinden sonra pazar seferleri gelir.
export const getUpcomingTrips = (trips: Trip[], date: Date): UpcomingTrip[] => {
  const upcoming = Array.from({ length: DAYS_TO_SEARCH }, (_, day) =>
    getTripsOfDay(trips, date, day),
  ).flat();

  return upcoming.filter(
    ({ waitMinutes }) => waitMinutes < upcoming[0].waitMinutes + MINUTES_IN_DAY,
  );
};
