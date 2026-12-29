import type { RunDay, Trip } from "./trip";

// The timetable's two day groups: "weekday + Saturday" and "Sunday + holiday".
export type DayGroup = "weekdays" | "holidays";

export const DAY_GROUPS: readonly DayGroup[] = ["weekdays", "holidays"];

export const getDayGroup = (runDay: RunDay): DayGroup =>
  runDay === "holiday" ? "holidays" : "weekdays";

export const filterByDayGroup = (trips: Trip[], group: DayGroup): Trip[] =>
  trips.filter((trip) => trip.runDays.some((runDay) => getDayGroup(runDay) === group));
