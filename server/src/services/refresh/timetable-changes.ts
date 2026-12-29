import type { TimetableRoute } from '../../types/timetable';

const getKey = ({ provider, routeId }: TimetableRoute): string => `${provider}-${routeId}`;

// updatedAt her okumada değiştiği için yalnızca seferleri karşılaştırırız.
export const findChangedRoutes = (previous: TimetableRoute[], next: TimetableRoute[]): string[] => {
    const previousTrips = new Map(previous.map((route) => [getKey(route), JSON.stringify(route.trips)]));
    return next.filter((route) => previousTrips.get(getKey(route)) !== JSON.stringify(route.trips)).map(getKey);
};
