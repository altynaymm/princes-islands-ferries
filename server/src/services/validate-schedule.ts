import type { NormalizedSchedule, Trip } from '../types/normalize-schedule';

// "07:35" ya da Maltepe hattındaki gibi "07:35 *".
const TIME = /^([01]\d|2[0-3]):[0-5]\d( \*)?$/;

const isValidTrip = ({ stops }: Trip): boolean => {
    const served = stops.filter((stop) => stop.time !== null);
    return (
        served.length >= 2 &&
        served.some((stop) => stop.time) &&
        served.every((stop) => stop.station && (stop.time === undefined || TIME.test(stop.time ?? '')))
    );
};

// Site değişip okuyucu bozulursa boş ya da hatalı tarife, eldeki doğru tarifenin üstüne yazılmasın.
export const assertValidSchedule = ({ routeId, days }: NormalizedSchedule): void => {
    if (days.length === 0) throw new Error(`${routeId}: no timetable found`);

    days.forEach(({ label, trips }) => {
        if (trips.length === 0) throw new Error(`${routeId}: "${label}" has no trips`);
        const invalid = trips.find((trip) => !isValidTrip(trip));
        if (invalid) throw new Error(`${routeId}: invalid trip ${JSON.stringify(invalid.stops)}`);
    });
};
