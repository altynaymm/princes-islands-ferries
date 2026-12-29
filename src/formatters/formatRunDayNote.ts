import type { DayGroup } from "@/domain/dayGroup";
import type { Trip } from "@/domain/trip";

// On the "Hafta içi + Cumartesi" tab, marks trips that run on only one of the two days.
export const formatRunDayNote = ({ runDays }: Trip, group: DayGroup): string | null => {
  if (group === "holidays") return null;
  if (!runDays.includes("saturday")) return "Cumartesi yapılmaz";
  if (!runDays.includes("weekday")) return "Yalnızca cumartesi";
  return null;
};
