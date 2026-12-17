export type Journey = {
  from: string;
  to: string;
};

export type JourneyField = keyof Journey;

export const DEFAULT_JOURNEY: Journey = { from: "Bostancı", to: "Büyükada" };

export const swapJourney = ({ from, to }: Journey): Journey => ({ from: to, to: from });

// Diğer uçtaki iskele seçilirse yön değişir; kalkış ve varış hiçbir zaman aynı olmaz.
export const selectStation = (
  journey: Journey,
  field: JourneyField,
  station: string,
): Journey => {
  const otherField: JourneyField = field === "from" ? "to" : "from";
  return station === journey[otherField] ? swapJourney(journey) : { ...journey, [field]: station };
};
