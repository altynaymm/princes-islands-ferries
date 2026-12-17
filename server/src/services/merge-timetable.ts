import type { TimetableRoute } from '../types/timetable';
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
