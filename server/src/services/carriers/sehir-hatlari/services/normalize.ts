import type { NormalizedSchedule, Trip } from '../../../../types/normalize-schedule';
import type { ParsedTrip } from '../parsers/build-trips';
import type parseSehirHatlariPage from '../parsers/parse-page';

type NormalizeSehirHatlariInput = {
    routeId: string;
    parsed: ReturnType<typeof parseSehirHatlariPage>;
};

// The site writes the star into the time cell, "06:45 *": the trip doesn't run on Sundays and holidays.
const STAR = / \*$/;

const normalizeTrip = ({ stops }: ParsedTrip): Trip => ({
    isSpecial: stops.some(({ time }) => time !== null && STAR.test(time)),
    stops: stops.map(({ station, time }) => ({ station, time: time === null ? null : time.replace(STAR, '') })),
});

export const normalizeSehirHatlari = ({ routeId, parsed }: NormalizeSehirHatlariInput): NormalizedSchedule => ({
    provider: 'sehirhatlari',
    routeId,
    days: parsed.map(({ label, trips }) => ({ label, trips: trips.map(normalizeTrip) })),
});
