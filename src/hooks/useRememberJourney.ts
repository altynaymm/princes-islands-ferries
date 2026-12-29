import { useEffect } from "react";
import type { Journey } from "@/domain/journey";
import { addRecentJourney } from "@/domain/recentJourneys";
import { loadRecentJourneys, saveRecentJourneys } from "@/services/recentJourneysStorage";

// Only journeys with trips are remembered; searches with no results don't fill the list.
export const useRememberJourney = ({ from, to }: Journey, hasTrips: boolean) => {
  useEffect(() => {
    if (hasTrips) saveRecentJourneys(addRecentJourney(loadRecentJourneys(), { from, to }));
  }, [from, to, hasTrips]);
};
