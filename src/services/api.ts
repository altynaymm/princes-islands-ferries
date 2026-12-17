import type { TimetableRoute } from "@/domain/timetable";

// Yayında Cloudflare Worker'dan (worker/index.ts), geliştirirken public klasöründen gelir.
export const fetchTimetable = async (): Promise<TimetableRoute[]> => {
  const response = await fetch("/timetable.json", { cache: "no-cache" });
  if (!response.ok) throw new Error(`Timetable request failed: ${response.status}`);

  const routes: TimetableRoute[] = await response.json();
  if (routes.length === 0) throw new Error("Timetable is empty");
  return routes;
};
