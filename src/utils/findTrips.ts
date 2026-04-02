import type { NormalizedSchedule, Trip } from "@/types/schedule";

export type FoundTrip = {
  routeId: string;
  provider: string
  dayLabel: string;
  trip: Trip;
};

const findTrips = (
  schedule: NormalizedSchedule[],
  from: string,
  to: string,
): FoundTrip[] => {
  const result: FoundTrip[] = [];

  schedule.forEach((route) => {
    route.days.forEach((day) => {
      day.trips.forEach((trip) => {
        const fromStop = trip.stops.find((s) => s.station === from);
        const toStop = trip.stops.find((s) => s.station === to);

        if (!fromStop || !toStop) return;
        if (fromStop.time === null || toStop.time === null) return;

        const fromIndex = trip.stops.indexOf(fromStop);
        const toIndex = trip.stops.indexOf(toStop);

        if (fromIndex < toIndex) {
          result.push({
            routeId: route.routeId,
            provider: route.provider,
            dayLabel: day.label,
            trip,
          });
        }
      });
    });
  });

  return result;
};

export default findTrips;