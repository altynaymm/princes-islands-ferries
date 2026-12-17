import type { NormalizedSchedule, Trip } from '../types/normalize-schedule';
import type { RunDay } from './run-days';
import { cleanTime, type FoundTrip } from './trip-search';
import { getLineName } from './line-names';

export type TripStop = {
    station: string;
    time?: string;
};

export type TripResponse = {
    id: string;
    provider: NormalizedSchedule['provider'];
    lineName: string;
    runDays: RunDay[];
    departureTime: string;
    arrivalTime?: string;
    durationMinutes?: number;
    // Yalnızca vapurun gerçekten uğradığı duraklar.
    stops: TripStop[];
    fromIndex: number;
    toIndex: number;
};

const MINUTES_IN_DAY = 24 * 60;

const toMinutes = (time: string): number => {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
};

// Sefer gece yarısından sonra varabilir: 23:30 → 00:05.
const getDuration = (departure: string, arrival?: string): number | undefined =>
    arrival === undefined
        ? undefined
        : (toMinutes(arrival) - toMinutes(departure) + MINUTES_IN_DAY) % MINUTES_IN_DAY;

const getServedStops = (stops: Trip['stops'], fromIndex: number, toIndex: number) => {
    const isServed = (stop: Trip['stops'][number]) => stop.time !== null;
    const countBefore = (index: number) => stops.slice(0, index).filter(isServed).length;

    return {
        stops: stops.filter(isServed).map(({ station, time }) => ({ station, time: cleanTime(time) })),
        fromIndex: countBefore(fromIndex),
        toIndex: countBefore(toIndex),
    };
};

export const toTripResponse = (found: FoundTrip): TripResponse => {
    const { provider, routeId, runDays, trip, fromStop, toStop, fromIndex, toIndex } = found;

    return {
        id: [provider, routeId, fromStop.time, toStop.time ?? 'x'].join('|'),
        provider,
        lineName: getLineName(provider, routeId),
        runDays,
        departureTime: fromStop.time,
        arrivalTime: toStop.time,
        durationMinutes: getDuration(fromStop.time, toStop.time),
        ...getServedStops(trip.stops, fromIndex, toIndex),
    };
};
