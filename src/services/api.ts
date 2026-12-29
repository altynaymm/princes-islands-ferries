import type { Report } from "@/domain/report";
import type { TimetableRoute } from "@/domain/timetable";

// Served by the Cloudflare Worker (worker/index.ts) in production, from the public folder in development.
export const fetchTimetable = async (): Promise<TimetableRoute[]> => {
  const response = await fetch("/timetable.json", { cache: "no-cache" });
  if (!response.ok) throw new Error(`Timetable request failed: ${response.status}`);

  const routes: TimetableRoute[] = await response.json();
  if (routes.length === 0) throw new Error("Timetable is empty");
  return routes;
};

export const sendReport = async (report: Report): Promise<void> => {
  const response = await fetch("/reports.json", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(report),
  });
  if (!response.ok) throw new Error(`Report request failed: ${response.status}`);
};
