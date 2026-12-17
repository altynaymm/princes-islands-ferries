import type { StoredSchedule, Trip } from '../types/normalize-schedule';
import type { TimetableRoute, TimetableStop, TimetableTrip } from '../types/timetable';
import { getLineName } from './line-names';
import { estimateArrivals } from './mavi-marmara/services/estimate-arrivals';
import { getRunDays } from './run-days';

type Stop = Trip['stops'][number];

// "07:35 *" → "07:35". Başında yıldız olan eski "*22:05" kayıtları süresi dolmuş seferlerdi.
const cleanTime = (time?: string | null): string | undefined => time?.match(/^\d{2}:\d{2}/)?.[0];

const isReadable = ({ time }: Stop): boolean => !time || cleanTime(time) !== undefined;

const hasStar = ({ isSpecial, stops }: Trip): boolean =>
    Boolean(isSpecial) || stops.some((stop) => stop.time?.includes('*'));

// null: tarifede çizgi var, vapur bu iskeleye uğramıyor.
const getServedStops = (stops: Stop[]): TimetableStop[] =>
    stops
        .filter((stop) => stop.station && stop.time !== null)
        .map(({ station, time }) => (time ? { station, time: cleanTime(time) } : { station }));

const toRoute = ({ provider, routeId, updatedAt, days }: StoredSchedule): TimetableRoute => {
    const trips = days.flatMap(({ label, trips }) =>
        trips
            .filter((trip) => trip.stops.every(isReadable))
            .map((trip): TimetableTrip => ({
                runDays: getRunDays({ provider, dayLabel: label, isSpecial: hasStar(trip) }),
                stops: getServedStops(trip.stops),
            })),
    );

    return { provider, routeId, lineName: getLineName(provider, routeId), updatedAt, trips };
};

export const buildTimetable = (schedules: StoredSchedule[]): TimetableRoute[] =>
    estimateArrivals(schedules.map(toRoute));
