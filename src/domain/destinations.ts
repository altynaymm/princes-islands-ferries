import { isComplete, type JourneyDraft, type JourneyField } from "./journey";
import { getStations, type TimetableRoute } from "./timetable";

// Aktarmasız gidilebilen iskeleler: vapurun, biniş iskelesinden sonra uğradıkları.
export const getDestinations = (routes: TimetableRoute[], from: string): string[] => {
  const stations = routes
    .flatMap((route) => route.trips)
    .flatMap(({ stops }) => {
      const boarding = stops.findIndex((stop) => stop.station === from && stop.time);
      return boarding === -1 ? [] : stops.slice(boarding + 1);
    })
    .map((stop) => stop.station);

  return [...new Set(stations)].filter((station) => station !== from);
};

// Kalkış iskelesi hep serbesttir; varış, seçilmiş kalkışa göre daralır.
export const getSelectableStations = (
  routes: TimetableRoute[],
  draft: JourneyDraft,
  field: JourneyField,
): string[] =>
  field === "to" && draft.from ? getDestinations(routes, draft.from) : getStations(routes);

// Kalkış değişince eski varışa vapur kalmadıysa varış yeniden seçilir.
export const clearUnreachable = (draft: JourneyDraft, routes: TimetableRoute[]): JourneyDraft => {
  const isUnreachable =
    isComplete(draft) && !getDestinations(routes, draft.from).includes(draft.to);
  return isUnreachable ? { ...draft, to: null } : draft;
};
