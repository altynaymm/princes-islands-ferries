import { isComplete, type JourneyDraft, type JourneyField } from "./journey";
import { getStations, type TimetableRoute } from "./timetable";

// Piers reachable without changing: the ones the ferry calls at after the boarding pier.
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

// Any departure pier can be picked; arrivals narrow down to the chosen departure.
export const getSelectableStations = (
  routes: TimetableRoute[],
  draft: JourneyDraft,
  field: JourneyField,
): string[] =>
  field === "to" && draft.from ? getDestinations(routes, draft.from) : getStations(routes);

// If no ferry goes to the old arrival after the departure changes, the arrival is picked again.
export const clearUnreachable = (draft: JourneyDraft, routes: TimetableRoute[]): JourneyDraft => {
  const isUnreachable =
    isComplete(draft) && !getDestinations(routes, draft.from).includes(draft.to);
  return isUnreachable ? { ...draft, to: null } : draft;
};
