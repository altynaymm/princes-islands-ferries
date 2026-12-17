import type { NormalizedSchedule, Trip } from '../types/normalize-schedule';
import { getRunDays, RUN_DAYS, type RunDay } from './run-days';

type Stop = Trip['stops'][number];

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
    provider: NormalizedSchedule['provider'];
    runDays: RunDay[];
    trip: Trip;
    fromStop: ResolvedStop;
    toStop: ResolvedArrival;
    fromIndex: number;
    toIndex: number;
};

const dedupeKey = (found: FoundTrip): string =>
    `${found.provider}|${found.fromStop.time}|${found.toStop.time ?? ''}`;

// Источники иногда дописывают к времени сноски вида "07:35 *" — оставляем только HH:MM.
// Время, которое НАЧИНАЕТСЯ со звёздочки, намеренно не принимаем: так у Mavi Marmara
// остаются рейсы с "**", которые выполнялись только до 1 ноября 2025.
export const cleanTime = (time?: string | null): string | undefined =>
    time?.match(/^\d{1,2}:\d{2}/)?.[0];

// null — в расписании прочерк, паром сюда не заходит.
// undefined — заходит, но перевозчик не публикует время (Mavi Marmara).
const callsAt = (stop: Stop): boolean => stop.time !== null;

// На кольцевой линии станция встречается дважды (Bostancı → … → Bostancı),
// поэтому ищем прибытие только ПОСЛЕ отправления.
const findLeg = (stops: Stop[], from: string, to: string) => {
    for (let i = 0; i < stops.length; i++) {
        const time = cleanTime(stops[i].time);
        if (stops[i].station !== from || !time) continue;

        const j = stops.findIndex((s, index) => index > i && s.station === to && callsAt(s));
        if (j !== -1) {
            return {
                fromStop: { station: from, time },
                toStop: { station: to, time: cleanTime(stops[j].time) },
                fromIndex: i,
                toIndex: j,
            };
        }
    }
    return null;
};

const hasStar = (trip: Trip): boolean =>
    Boolean(trip.isSpecial) || trip.stops.some((s) => s.time?.includes('*'));

export const findTrips = (
    schedules: NormalizedSchedule[],
    from: string,
    to: string,
): FoundTrip[] => {
    // Один и тот же рейс может встречаться в нескольких day-расписаниях
    // (будни/воскресенье) или под разными routeId одного перевозчика —
    // показываем его один раз, но со всеми днями, когда он выполняется.
    const found = new Map<string, FoundTrip>();

    schedules.forEach((route) => {
        route.days.forEach((day) => {
            day.trips.forEach((trip) => {
                const leg = findLeg(trip.stops, from, to);
                if (!leg) return;

                const runDays = getRunDays({
                    provider: route.provider,
                    dayLabel: day.label,
                    isSpecial: hasStar(trip),
                });
                if (runDays.length === 0) return;

                const candidate: FoundTrip = {
                    routeId: route.routeId,
                    provider: route.provider,
                    runDays,
                    trip,
                    ...leg,
                };

                const key = dedupeKey(candidate);
                const existing = found.get(key);
                if (!existing) {
                    found.set(key, candidate);
                    return;
                }
                existing.runDays = RUN_DAYS.filter(
                    (d) => existing.runDays.includes(d) || runDays.includes(d),
                );
            });
        });
    });

    return [...found.values()].sort((a, b) => a.fromStop.time.localeCompare(b.fromStop.time));
};
