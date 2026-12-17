import type { NormalizedSchedule, Trip } from '../types/normalize-schedule';

export type ResolvedStop = {
    station: string;
    time: string;
};

export type ResolvedArrival = {
    station: string;
    time?: string;
};

export type FoundTrip = {
    routeId: string;
    provider: string;
    dayLabel: string;
    trip: Trip;
    fromStop: ResolvedStop;
    toStop: ResolvedArrival;
};

const dedupeKey = (found: FoundTrip): string =>
    `${found.provider}|${found.fromStop.time}|${found.toStop.time ?? ''}|${found.trip.isSpecial ?? false}`;

// Источники иногда дописывают к времени сноски вида "07:35 *" — оставляем только HH:MM.
const cleanTime = (time?: string | null): string | undefined =>
    time?.match(/^\d{1,2}:\d{2}/)?.[0];

export const findTrips = (
    schedules: NormalizedSchedule[],
    from: string,
    to: string,
): FoundTrip[] => {
    const result: FoundTrip[] = [];

    schedules.forEach((route) => {
        route.days.forEach((day) => {
            day.trips.forEach((trip) => {
                const fromIndex = trip.stops.findIndex((s) => s.station === from);
                const toIndex = trip.stops.findIndex((s) => s.station === to);

                if (fromIndex === -1 || toIndex === -1 || fromIndex >= toIndex) return;

                const fromStop = trip.stops[fromIndex];
                const toStop = trip.stops[toIndex];

                const fromTime = cleanTime(fromStop.time);
                if (!fromTime) return;

                result.push({
                    routeId: route.routeId,
                    provider: route.provider,
                    dayLabel: day.label,
                    trip,
                    fromStop: { station: fromStop.station, time: fromTime },
                    toStop: { station: toStop.station, time: cleanTime(toStop.time) },
                });
            });
        });
    });

    // Одна и та же физическая отправка может встречаться в нескольких
    // day-расписаниях (будни/выходные) или под разными routeId одного
    // перевозчика — показываем такой рейс только один раз.
    const seen = new Set<string>();
    const deduped = result.filter((found) => {
        const key = dedupeKey(found);
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
    });

    return deduped.sort((a, b) => a.fromStop.time.localeCompare(b.fromStop.time));
};
