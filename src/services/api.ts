import type { TimetableRoute } from "@/domain/timetable";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

export const fetchTimetable = async (): Promise<TimetableRoute[]> => {
  const response = await fetch(`${API_URL}/api/timetable`);
  if (!response.ok) throw new Error(`Timetable request failed: ${response.status}`);

  const routes: TimetableRoute[] = await response.json();
  if (routes.length === 0) throw new Error("Timetable is empty");
  return routes;
};
