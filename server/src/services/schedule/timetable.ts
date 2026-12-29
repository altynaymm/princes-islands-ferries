import type { LoadedSchedule, Trip } from '../../types/normalize-schedule';
import type { TimetableRoute, TimetableStop, TimetableTrip } from '../../types/timetable';
import { estimateArrivals } from '../carriers/mavi-marmara/estimate-arrivals';
import { getLineName } from './line-names';
import { getRunDays } from './run-days';

type Stop = Trip['stops'][number];

// null: the timetable has a dash, the ferry doesn't call at this pier.
const getServedStops = (stops: Stop[]): TimetableStop[] =>
    stops
        .filter((stop) => stop.station && stop.time !== null)
        .map(({ station, time }) => (time ? { station, time } : { station }));

const toRoute = ({ provider, routeId, updatedAt, days }: LoadedSchedule): TimetableRoute => {
    const trips = days.flatMap(({ label, trips }) =>
        trips.map((trip): TimetableTrip => ({
            runDays: getRunDays({ provider, dayLabel: label, isSpecial: Boolean(trip.isSpecial) }),
            stops: getServedStops(trip.stops),
        })),
    );

    return { provider, routeId, lineName: getLineName(provider, routeId), updatedAt, trips };
};

// Mavi Marmara publishes only departures. Its arrivals are estimated here, after every line is built,
// because the estimate looks at the departures of all Mavi Marmara lines.
export const buildTimetable = (schedules: LoadedSchedule[]): TimetableRoute[] =>
    estimateArrivals(schedules.map(toRoute));
