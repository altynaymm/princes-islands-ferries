import type { Trip } from "./trip";

// Bir durağın yolcunun yolculuğundaki yeri.
export type StopRole = "before" | "boarding" | "onboard" | "alighting" | "after";

type Journey = Pick<Trip, "fromIndex" | "toIndex">;

export const getStopRole = (index: number, { fromIndex, toIndex }: Journey): StopRole => {
  if (index < fromIndex) return "before";
  if (index === fromIndex) return "boarding";
  if (index < toIndex) return "onboard";
  return index === toIndex ? "alighting" : "after";
};
