import type { TimetableRoute } from '../../types/timetable';
import type { FailedSource } from './load-schedules';

// Kaynak kimliği ya tek bir hattı ("mavimarmara-bostanci-buyukada") ya da bütün taşıyıcıyı ("prens-tur") gösterir.
const isFrom = ({ provider, routeId }: TimetableRoute, { id }: FailedSource): boolean =>
    id === provider || id === `${provider}-${routeId}`;

// Okunamayan kaynağın hatları, eski saatleri ve eski updatedAt değeriyle yayında kalır.
export const mergeTimetable = (
    fresh: TimetableRoute[],
    previous: TimetableRoute[],
    failed: FailedSource[],
): TimetableRoute[] => [
    ...fresh,
    ...previous.filter((route) => failed.some((source) => isFrom(route, source))),
];

// Aynı hattın iki kaydından daha yeni okunanı seçer.
export const pickNewest = (first: TimetableRoute[], second: TimetableRoute[]): TimetableRoute[] => {
    const newest = new Map<string, TimetableRoute>();
    [...first, ...second].forEach((route) => {
        const key = `${route.provider}-${route.routeId}`;
        const current = newest.get(key);
        if (!current || route.updatedAt > current.updatedAt) newest.set(key, route);
    });
    return [...newest.values()];
};
