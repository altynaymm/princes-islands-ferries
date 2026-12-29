import type { Trip } from "./trip";

// Where a stop sits in the passenger's journey.
export type StopRole = "before" | "boarding" | "onboard" | "alighting" | "after";

type TripLeg = Pick<Trip, "fromIndex" | "toIndex">;

export const getStopRole = (index: number, { fromIndex, toIndex }: TripLeg): StopRole => {
  if (index < fromIndex) return "before";
  if (index === fromIndex) return "boarding";
  if (index < toIndex) return "onboard";
  return index === toIndex ? "alighting" : "after";
};
