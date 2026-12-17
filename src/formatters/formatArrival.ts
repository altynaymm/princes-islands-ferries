import type { Trip } from "@/domain/trip";
import { formatApproximate } from "./formatApproximate";
import { formatDuration } from "./formatDuration";

export const formatArrivalTime = ({ arrivalTime, isArrivalEstimated }: Trip): string | null =>
  arrivalTime ? `varış ${formatApproximate(arrivalTime, isArrivalEstimated)}` : null;

export const formatTripDuration = ({ durationMinutes, isArrivalEstimated }: Trip): string | null =>
  durationMinutes === undefined
    ? null
    : formatApproximate(formatDuration(durationMinutes), isArrivalEstimated);
