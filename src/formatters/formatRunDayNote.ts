import type { DayGroup } from "@/domain/dayGroup";
import type { Trip } from "@/domain/trip";

// "Hafta içi + Cumartesi" sekmesinde iki günden yalnızca birinde yapılan seferleri belirtir.
export const formatRunDayNote = ({ runDays }: Trip, group: DayGroup): string | null => {
  if (group === "holidays") return null;
  if (!runDays.includes("saturday")) return "Cumartesi yapılmaz";
  if (!runDays.includes("weekday")) return "Yalnızca cumartesi";
  return null;
};
