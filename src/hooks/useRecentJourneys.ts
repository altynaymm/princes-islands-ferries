import { useMemo, useState } from "react";
import { getRecentJourneys } from "@/domain/recentJourneys";
import type { TimetableRoute } from "@/domain/timetable";
import { loadRecentJourneys } from "@/services/recentJourneysStorage";
import { useNow } from "./useNow";

export const useRecentJourneys = (routes: TimetableRoute[] | null) => {
  const now = useNow();
  const [journeys] = useState(loadRecentJourneys);
  return useMemo(() => getRecentJourneys(journeys, routes ?? [], now), [journeys, routes, now]);
};
