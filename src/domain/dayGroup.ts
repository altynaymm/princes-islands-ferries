import type { RunDay, Trip } from "./trip";

// Listedeki iki sekme: "hafta içi + cumartesi" ve "pazar + tatil".
export type DayGroup = "weekdays" | "holidays";

export const DAY_GROUPS: readonly DayGroup[] = ["weekdays", "holidays"];

export const getDayGroup = (runDay: RunDay): DayGroup =>
  runDay === "holiday" ? "holidays" : "weekdays";

export const filterByDayGroup = (trips: Trip[], group: DayGroup): Trip[] =>
  trips.filter((trip) => trip.runDays.some((runDay) => getDayGroup(runDay) === group));
