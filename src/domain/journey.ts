export type Journey = {
  from: string;
  to: string;
};

export type JourneyField = keyof Journey;

// Until the user finishes choosing, one or both ends may be empty.
export type JourneyDraft = Record<JourneyField, string | null>;

export const EMPTY_JOURNEY: JourneyDraft = { from: null, to: null };

export const isComplete = (draft: JourneyDraft): draft is Journey =>
  draft.from !== null && draft.to !== null;

export const isSameJourney = (a: Journey, b: Journey): boolean =>
  a.from === b.from && a.to === b.to;

export const swapJourney = <T extends JourneyDraft>({
  from,
  to,
}: T): Record<JourneyField, T[JourneyField]> => ({ from: to, to: from });

// Picking the pier at the other end swaps the direction; departure and arrival are never the same.
export const selectStation = (
  draft: JourneyDraft,
  field: JourneyField,
  station: string,
): JourneyDraft => {
  const otherField: JourneyField = field === "from" ? "to" : "from";
  return station === draft[otherField] ? swapJourney(draft) : { ...draft, [field]: station };
};
