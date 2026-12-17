import type { Provider, RunDay, TripStop } from "./trip";

export type TimetableTrip = {
  runDays: RunDay[];
  stops: TripStop[];
};

// Sunucudan inen ve telefonda saklanan tarife.
export type TimetableRoute = {
  provider: Provider;
  routeId: string;
  lineName: string;
  updatedAt: string;
  trips: TimetableTrip[];
};

export const getStations = (routes: TimetableRoute[]): string[] => [
  ...new Set(
    routes
      .flatMap((route) => route.trips)
      .flatMap((trip) => trip.stops)
      .map((stop) => stop.station),
  ),
];
