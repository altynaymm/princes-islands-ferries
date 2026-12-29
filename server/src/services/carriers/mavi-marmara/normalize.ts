import type { NormalizedSchedule, Trip } from '../../../types/normalize-schedule';
import type parseMaviMarmaraPage from './parse-page';

type NormalizeMaviMarmaraInput = {
    routeId: string;
    parsed: ReturnType<typeof parseMaviMarmaraPage>;
};

const STATIONS: Record<string, string> = {
    BOSTANCI: 'Bostancı',
    BÜYÜKADA: 'Büyükada',
    HEYBELİADA: 'Heybeliada',
    BURGAZADA: 'Burgazada',
    KINALIADA: 'Kınalıada',
};

// An unknown pier would show up in the app as raw text; failing the line is safer.
const readStation = (name: string): string => {
    const station = STATIONS[name];
    if (!station) throw new Error(`Unknown pier: "${name}"`);
    return station;
};

// The ferry runs a ring line and calls at several islands on one trip. The route column gives the
// real calling order, e.g. "HEYBELİADA - BÜYÜKADA", not the pair in the page title.
const readRoute = (route: string): string[] =>
    route
        // The site writes both "DİREKT - BOSTANCI" and "DİREKT BOSTANCI".
        .replace('DİREKT', '')
        .split('-')
        .map((name) => name.trim())
        .filter(Boolean)
        .map(readStation);

export const normalizeMaviMarmara = ({ routeId, parsed: { from, trips } }: NormalizeMaviMarmaraInput): NormalizedSchedule => ({
    provider: 'mavimarmara',
    routeId,
    days: [
        {
            label: 'Her gün',
            trips: trips.map(
                ({ time, isSpecial, route }): Trip => ({
                    isSpecial,
                    stops: [{ station: from, time }, ...readRoute(route).map((station) => ({ station }))],
                }),
            ),
        },
    ],
});
