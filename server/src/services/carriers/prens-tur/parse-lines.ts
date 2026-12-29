import type { NormalizedSchedule, Trip } from '../../../types/normalize-schedule';

const TIME = /\d{2}:\d{2}/g;

const parseTrip = (line: string, stations: string[]): Trip => {
    const times = line.match(TIME) ?? [];
    if (times.length !== stations.length) throw new Error(`Prens Tur: unexpected row "${line}"`);

    return {
        isSpecial: line.startsWith('*'),
        stops: stations.map((station, index) => ({ station, time: times[index] })),
    };
};

const createSchedule = (routeId: string, stations: string[], lines: string[]): NormalizedSchedule => ({
    provider: 'prens-tur',
    routeId,
    days: [{ label: 'Her gün', trips: lines.map((line) => parseTrip(line, stations)) }],
});

type Lines = { fromKartal: string[]; fromIslands: string[] };

export const parsePrensTurLines = ({ fromKartal, fromIslands }: Lines): NormalizedSchedule[] => [
    createSchedule('kartal-heybeliada', ['Kartal', 'Büyükada', 'Heybeliada'], fromKartal),
    createSchedule('heybeliada-kartal', ['Heybeliada', 'Büyükada', 'Kartal'], fromIslands),
];
