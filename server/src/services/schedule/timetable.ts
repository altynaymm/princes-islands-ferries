import type { LoadedSchedule, Trip } from '../../types/normalize-schedule';
import type { TimetableRoute, TimetableStop, TimetableTrip } from '../../types/timetable';
import { getLineName } from './line-names';
import { estimateArrivals } from '../carriers/mavi-marmara/services/estimate-arrivals';
import { getRunDays } from './run-days';

type Stop = Trip['stops'][number];

// Old Mavi Marmara records starting with a star, like "*22:05", were expired trips.
const cleanTime = (time?: string | null): string | undefined => time?.match(/^\d{2}:\d{2}/)?.[0];

const isReadable = ({ time }: Stop): boolean => !time || cleanTime(time) !== undefined;

// null: the timetable has a dash, the ferry doesn't call at this pier.
const getServedStops = (stops: Stop[]): TimetableStop[] =>
    stops
        .filter((stop) => stop.station && stop.time !== null)
        .map(({ station, time }) => (time ? { station, time: cleanTime(time) } : { station }));

const toRoute = ({ provider, routeId, updatedAt, days }: LoadedSchedule): TimetableRoute => {
    const trips = days.flatMap(({ label, trips }) =>
        trips
            .filter((trip) => trip.stops.every(isReadable))
            .map((trip): TimetableTrip => ({
                runDays: getRunDays({ provider, dayLabel: label, isSpecial: Boolean(trip.isSpecial) }),
                stops: getServedStops(trip.stops),
            })),
    );

    return { provider, routeId, lineName: getLineName(provider, routeId), updatedAt, trips };
};

export const buildTimetable = (schedules: LoadedSchedule[]): TimetableRoute[] =>
    estimateArrivals(schedules.map(toRoute));
