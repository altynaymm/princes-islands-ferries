
import { NormalizedSchedule, Trip } from "../../../types/normalize-schedule";
import parseFerriesSchedule from "../parsers/parse-schedule";

type ParsedSehirHatlari = Awaited<ReturnType<typeof parseFerriesSchedule>>

type NormalizeSehirHatlariInput = {
  routeId: string;
  parsed: ParsedSehirHatlari;
};

interface InputStop {
  station: string;
  time: string | null;
}

interface InputTrip {
  stops: InputStop[];
  isSpecial?: boolean;
}


const mapDayType = (
  label: string
): 'everyday' | 'weekday' | 'weekend' | 'custom' => {
  const l = label.toLocaleLowerCase('tr');

  if (l.includes('hafta içi')) return 'weekday';
  if (l.includes('pazar')) return 'weekend';
  if (l.includes('her gün')) return 'everyday';

  return 'custom';
};


const normalizeStops = (stops: InputStop[]): Trip['stops'] =>
  stops.map(({ station, time }) => ({
    station,
    time: time ?? null,
  }));

const normalizeTrips = (trips: InputTrip[]): Trip[] =>
  trips.map(trip => ({
    stops: normalizeStops(trip.stops),
    isSpecial: trip.isSpecial ?? false, // undefined yerine false
  }));

export const normalizeSehirHatlari = (
  input: NormalizeSehirHatlariInput
): NormalizedSchedule => ({
  provider: 'sehirhatlari',
  routeId: input.routeId,
  days: input.parsed.map(dayBlock => ({
    type: mapDayType(dayBlock.days),
    label: dayBlock.days,
    trips: normalizeTrips(dayBlock.trips),
  })),
});

