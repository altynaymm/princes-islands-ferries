
import { NormalizedSchedule } from "../../../types/normalize-schedule";
import parseMaviMarmaraPage from "../parsers/parse-schedule";


type ParsedMaviMarmara = ReturnType<typeof parseMaviMarmaraPage>

type NormalizeMaviInput = {
    routeId: string;
    parsed: ParsedMaviMarmara;
};
;

const parseDestination = (destination: string) => {

    const cleaned = destination
        .replace(/tarifesi/i, '')
        .trim();

    const [from, to] = cleaned
        .split('-')
        .map(s => s.trim());

    if (!from || !to) {
        throw new Error(`Invalid destination format: ${destination}`);
    }

    return { from, to };
};

// Паром ходит по кольцевой линии и за один рейс заходит на несколько
// островов — реальный порядок захода дан в колонке маршрута строки
// (например "HEYBELİADA - BÜYÜKADA"), а не парой из заголовка страницы.
const STATION_ALIASES: Record<string, string> = {
    BOSTANCI: 'Bostancı',
    BÜYÜKADA: 'Büyükada',
    HEYBELİADA: 'Heybeliada',
    BURGAZADA: 'Burgazada',
    KINALIADA: 'Kınalıada',
};

const parseWaypoints = (routeLabel: string): string[] =>
    routeLabel
        // Site "DİREKT - BOSTANCI" ve "DİREKT BOSTANCI" yazımlarını birlikte kullanıyor.
        .replace('DİREKT', '')
        .split('-')
        .map((token) => token.trim())
        .filter(Boolean)
        .map((token) => STATION_ALIASES[token] ?? token);

const buildStops = (
    from: string,
    to: string,
    routeLabel: string,
    rowTime: string
) => {
    const waypoints = parseWaypoints(routeLabel);

    if (waypoints.length === 0) {
        return [
            { station: from, time: rowTime },
            { station: to }
        ];
    }

    return [
        { station: from, time: rowTime },
        ...waypoints.map((station) => ({ station })),
    ];
};


export const normalizeMaviMarmara = (
    input: NormalizeMaviInput
): NormalizedSchedule => {
    const { routeId, parsed } = input;

    const { from, to } = parseDestination(parsed.destination);

    return {
        provider: 'mavimarmara',
        routeId,
        days: [
            {
                type: 'everyday',
                label: 'Her gün',
                trips: parsed.tables.map(row => ({
                    isSpecial: row.isSpecial,
                    stops: buildStops(from, to, row.route, row.time,)
                }))
            }
        ]
    };
};

