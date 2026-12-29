import type { TimetableRoute, TimetableStop, TimetableTrip } from '../../../types/timetable';
import { DURATIONS } from './durations';

const MINUTES_IN_DAY = 24 * 60;
const MAX_CORRECTION = 10;
const HOME_PORT = 'Bostancı';

type Departures = Map<string, number[]>;

const toMinutes = (time: string): number => {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
};

const toTime = (total: number): string => {
    const minutes = total % MINUTES_IN_DAY;
    return [Math.floor(minutes / 60), minutes % 60].map((part) => String(part).padStart(2, '0')).join(':');
};

const collectDepartures = (routes: TimetableRoute[]): Departures => {
    const departures: Departures = new Map();
    routes.flatMap((route) => route.trips).forEach(({ stops: [first] }) => {
        if (!first?.time) return;
        departures.set(first.station, [...(departures.get(first.station) ?? []), toMinutes(first.time)]);
    });
    return departures;
};

// On trips with stops the published duration is sometimes later than the ferry's next departure from there:
// 17:30 + 50 min = 18:20, but it leaves Büyükada at 18:15. In that case we take the earlier one.
// Several lines leave Bostancı, so a close departure there may be another ferry's; we don't correct there.
const correctByDeparture = (estimate: number, station: string, departures: Departures): number =>
    departures.get(station)?.find((time) => time < estimate && time >= estimate - MAX_CORRECTION) ?? estimate;

const estimateTrip = (trip: TimetableTrip, departures: Departures): TimetableTrip => {
    const departure = trip.stops[0]?.time;
    if (!departure) return trip;

    const stops = trip.stops.map((stop, index): TimetableStop => {
        const path = trip.stops.slice(0, index + 1).map(({ station }) => station);
        const duration = DURATIONS[path.join('|')];
        if (stop.time || duration === undefined) return stop;

        const published = toMinutes(departure) + duration;
        const canCorrect = index > 1 && stop.station !== HOME_PORT;
        const arrival = canCorrect ? correctByDeparture(published, stop.station, departures) : published;
        return { ...stop, time: toTime(arrival), isEstimated: true };
    });

    return { ...trip, stops };
};

// Mavi Marmara publishes only departure times; arrivals are calculated from the duration table.
export const estimateArrivals = (routes: TimetableRoute[]): TimetableRoute[] => {
    const isMaviMarmara = ({ provider }: TimetableRoute) => provider === 'mavimarmara';
    const departures = collectDepartures(routes.filter(isMaviMarmara));

    return routes.map((route) =>
        isMaviMarmara(route)
            ? { ...route, trips: route.trips.map((trip) => estimateTrip(trip, departures)) }
            : route,
    );
};
