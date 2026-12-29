import type { TimetableRoute } from '../../types/timetable';
import type { FailedSource } from './load-schedules';

// A source id is either a single line ("mavimarmara-bostanci-buyukada") or a whole carrier ("prens-tur").
const isFrom = ({ provider, routeId }: TimetableRoute, { id }: FailedSource): boolean =>
    id === provider || id === `${provider}-${routeId}`;

// Lines of a source that couldn't be read stay live with their old times and old updatedAt.
export const mergeTimetable = (
    fresh: TimetableRoute[],
    previous: TimetableRoute[],
    failed: FailedSource[],
): TimetableRoute[] => [
    ...fresh,
    ...previous.filter((route) => failed.some((source) => isFrom(route, source))),
];

// Of two records of the same line, picks the one read more recently.
export const pickNewest = (first: TimetableRoute[], second: TimetableRoute[]): TimetableRoute[] => {
    const newest = new Map<string, TimetableRoute>();
    [...first, ...second].forEach((route) => {
        const key = `${route.provider}-${route.routeId}`;
        const current = newest.get(key);
        if (!current || route.updatedAt > current.updatedAt) newest.set(key, route);
    });
    return [...newest.values()];
};
