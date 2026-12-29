import type { NormalizedSchedule, Trip } from '../../types/normalize-schedule';

const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;

const isValidTrip = ({ stops }: Trip): boolean => {
    const served = stops.filter((stop) => stop.time !== null);
    return (
        served.length >= 2 &&
        served.some((stop) => stop.time) &&
        served.every((stop) => stop.station && (stop.time === undefined || TIME.test(stop.time ?? '')))
    );
};

// If a site changes and a parser breaks, an empty or wrong timetable must not replace the good one.
export const assertValidSchedule = ({ routeId, days }: NormalizedSchedule): void => {
    if (days.length === 0) throw new Error(`${routeId}: no timetable found`);

    days.forEach(({ label, trips }) => {
        if (trips.length === 0) throw new Error(`${routeId}: "${label}" has no trips`);
        const invalid = trips.find((trip) => !isValidTrip(trip));
        if (invalid) throw new Error(`${routeId}: invalid trip ${JSON.stringify(invalid.stops)}`);
    });
};
