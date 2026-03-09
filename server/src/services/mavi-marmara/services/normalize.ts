
import { NormalizedSchedule } from "../../../types/normalize-schedule";
import parseMaviFerriesSchedule from "../parsers/parse-schedule";


type ParsedMaviMarmara = Awaited<ReturnType<typeof parseMaviFerriesSchedule>>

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

const buildStops = (
    from: string,
    to: string,
    routeLabel: string,
    rowTime: string
) => {
    if (routeLabel.toUpperCase().includes('DİREKT')) {
        return [
            { station: from, time: rowTime },
            { station: to }
        ];
    }
    return [
        { station: from, time: rowTime },
        { station: to }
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

