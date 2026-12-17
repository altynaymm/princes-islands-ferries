import type { NormalizedSchedule, Trip } from '../../types/normalize-schedule';

const TIME = /\d{1,2}:\d{2}/g;
const MAX_LAST_LEG_MINUTES = 40;

const toMinutes = (time: string): number => {
    const [h, m] = time.split(':').map(Number);
    return h * 60 + m;
};

// OCR иногда отрывает последнюю колонку от строки: "09:45 10:00" и отдельно "10:25".
// Возвращаем одиночное время ближайшей неполной строке, которой оно подходит.
const joinTornRows = (rows: string[][], columns: number): string[][] => {
    const orphans = rows.filter((row) => row.length === 1).map(([time]) => time);

    return rows
        .filter((row) => row.length > 1)
        .map((row) => {
            if (row.length !== columns - 1) return row;

            const last = toMinutes(row[row.length - 1]);
            const index = orphans.findIndex((time) => {
                const leg = toMinutes(time) - last;
                return leg > 0 && leg <= MAX_LAST_LEG_MINUTES;
            });
            if (index === -1) return row;

            const [arrival] = orphans.splice(index, 1);
            return [...row, arrival];
        });
};

const extractSchedule = (lines: string[], stations: string[]): NormalizedSchedule => {
    const starred = new Set(
        lines.filter((line) => line.includes('*')).map((line) => line.match(TIME)?.[0]),
    );
    const rows = lines
        .map((line) => line.match(TIME) ?? [])
        .filter((row) => row.length > 0)
        .map((row) => [...row]);

    const trips: Trip[] = joinTornRows(rows, stations.length).map((times) => ({
        isSpecial: starred.has(times[0]),
        stops: stations.map((station, index) =>
            times[index] ? { station, time: times[index] } : { station },
        ),
    }));

    return {
        provider: 'prens-tur',
        routeId: `${stations[0]}-${stations[2]}`.toLowerCase(),
        days: [{ type: 'everyday', label: 'Her gün', trips }],
    };
};

export const parsePrensTurLines = (lines: string[]): NormalizedSchedule[] => {
    const kartalIndex = lines.indexOf("KARTAL'dan Kalkış");
    const adalarIndex = lines.indexOf("ADALAR'dan Kalkış");
    if (kartalIndex === -1 || adalarIndex === -1) {
        throw new Error('Prens Tur: schedule headers not found in OCR text');
    }

    return [
        extractSchedule(lines.slice(kartalIndex, adalarIndex), ['Kartal', 'Büyükada', 'Heybeliada']),
        extractSchedule(lines.slice(adalarIndex), ['Heybeliada', 'Büyükada', 'Kartal']),
    ];
};

// OCR bir sütunu kaçırdıysa yarım tarife yayınlamaktansa eskisini tutarız.
export const assertCompleteTrips = (schedules: NormalizedSchedule[]): void => {
    const trips = schedules.flatMap(({ days }) => days).flatMap((day) => day.trips);
    const incomplete = trips.filter((trip) => trip.stops.some((stop) => !stop.time));
    if (incomplete.length > 0) throw new Error(`${incomplete.length} trips have missing times`);
};
