import type { NormalizedSchedule } from '../types/normalize-schedule';
import type { RunDay } from './run-days';
import type { FoundTrip } from './trip-search';

// Record, а не массив: если появится новый перевозчик, TypeScript не даст о нём забыть.
const PROVIDER_ORDER: Record<NormalizedSchedule['provider'], number> = {
    sehirhatlari: 0,
    mavimarmara: 1,
    'prens-tur': 2,
};

export type TripTableCell = {
    arrivalTime?: string;
    duration: string;
    runDays: RunDay[];
};

export type TripTableRow = {
    time: string;
    cells: Partial<Record<string, TripTableCell[]>>;
};

export type TripTableResponse = {
    from: string;
    to: string;
    providers: string[];
    rows: TripTableRow[];
};

const calcDuration = (fromTime: string, toTime: string): string => {
    const [fh, fm] = fromTime.split(':').map(Number);
    const [th, tm] = toTime.split(':').map(Number);
    // Рейс может прибыть уже после полуночи: 23:30 → 00:05.
    const diffMinutes = (th * 60 + tm - (fh * 60 + fm) + 24 * 60) % (24 * 60);
    if (diffMinutes === 0) return '';

    const hours = Math.floor(diffMinutes / 60);
    const minutes = diffMinutes % 60;
    if (hours === 0) return `${minutes} мин`;
    return minutes === 0 ? `${hours} ч` : `${hours} ч ${String(minutes).padStart(2, '0')} мин`;
};

export const buildTripTable = (
    trips: FoundTrip[],
    from: string,
    to: string,
): TripTableResponse => {
    const providers = [...new Set(trips.map((t) => t.provider))].sort(
        (a, b) => PROVIDER_ORDER[a] - PROVIDER_ORDER[b],
    );

    const rowsByTime = new Map<string, TripTableRow>();

    trips.forEach(({ provider, runDays, fromStop, toStop }) => {
        const cell: TripTableCell = {
            arrivalTime: toStop.time,
            duration: toStop.time ? calcDuration(fromStop.time, toStop.time) : '',
            runDays,
        };

        const row = rowsByTime.get(fromStop.time) ?? { time: fromStop.time, cells: {} };
        row.cells[provider] = [...(row.cells[provider] ?? []), cell];
        rowsByTime.set(fromStop.time, row);
    });

    const rows = [...rowsByTime.values()].sort((a, b) => a.time.localeCompare(b.time));

    return { from, to, providers, rows };
};
