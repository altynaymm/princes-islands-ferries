import { useEffect } from "react";
import type { Journey } from "@/domain/journey";
import { addRecentJourney } from "@/domain/recentJourneys";
import { loadRecentJourneys, saveRecentJourneys } from "@/services/recentJourneysStorage";

// Yalnızca seferi olan yolculuklar hatırlanır; sonuçsuz aramalar listeyi doldurmaz.
export const useRememberJourney = ({ from, to }: Journey, hasTrips: boolean) => {
  useEffect(() => {
    if (hasTrips) saveRecentJourneys(addRecentJourney(loadRecentJourneys(), { from, to }));
  }, [from, to, hasTrips]);
};
