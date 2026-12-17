import type { NormalizedSchedule, Trip } from '../../types/normalize-schedule';

const TIME = /\d{2}:\d{2}/g;

const parseTrip = (line: string, stations: string[]): Trip => {
    const times = line.match(TIME) ?? [];
    if (times.length !== stations.length) throw new Error(`Prens Tur: unexpected row "${line}"`);

    return {
        isSpecial: line.startsWith('*'),
        stops: stations.map((station, index) => ({ station, time: times[index] })),
    };
};

const createSchedule = (lines: string[], stations: string[]): NormalizedSchedule => ({
    provider: 'prens-tur',
    routeId: `${stations[0]}-${stations[stations.length - 1]}`.toLowerCase(),
    days: [{ type: 'everyday', label: 'Her gün', trips: lines.map((line) => parseTrip(line, stations)) }],
});

type Lines = { fromKartal: string[]; fromIslands: string[] };

export const parsePrensTurLines = ({ fromKartal, fromIslands }: Lines): NormalizedSchedule[] => [
    createSchedule(fromKartal, ['Kartal', 'Büyükada', 'Heybeliada']),
    createSchedule(fromIslands, ['Heybeliada', 'Büyükada', 'Kartal']),
];
