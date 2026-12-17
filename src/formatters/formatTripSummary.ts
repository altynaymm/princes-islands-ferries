import type { Trip } from "@/domain/trip";
import { formatDuration } from "./formatDuration";
import { formatVia } from "./formatVia";

export const formatTripSummary = (trip: Trip): string => {
  const departure = `Kalkış ${trip.departureTime}`;
  if (!trip.arrivalTime || trip.durationMinutes === undefined) {
    return `${departure} · ${formatVia(trip)}`;
  }
  return `${departure} · varış ${trip.arrivalTime} · ${formatDuration(trip.durationMinutes)}`;
};
