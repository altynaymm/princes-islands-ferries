import type { Trip } from "@/domain/trip";
import { formatArrivalTime, formatTripDuration } from "./formatArrival";
import { formatVia } from "./formatVia";

export const formatTripSummary = (trip: Trip): string => {
  const details = trip.arrivalTime
    ? [formatArrivalTime(trip), formatTripDuration(trip)]
    : [formatVia(trip)];

  return [`Kalkış ${trip.departureTime}`, ...details].join(" · ");
};
