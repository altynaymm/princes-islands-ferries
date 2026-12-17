import type { TimetableRoute } from "@/domain/timetable";

// Dosyayı günde birkaç kez GitHub Actions üretir: server/src/scripts/build-timetable.ts
export const fetchTimetable = async (): Promise<TimetableRoute[]> => {
  const response = await fetch("/timetable.json", { cache: "no-cache" });
  if (!response.ok) throw new Error(`Timetable request failed: ${response.status}`);

  const routes: TimetableRoute[] = await response.json();
  if (routes.length === 0) throw new Error("Timetable is empty");
  return routes;
};
