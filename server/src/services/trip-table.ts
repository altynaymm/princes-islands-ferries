import type { FoundTrip } from './trip-search';

const PROVIDER_ORDER = ['sehirhatlari', 'mavimarmara', 'prenstur'] as const;

export type TripTableCell = {
    arrivalTime?: string;
    duration: string;
    isSpecial: boolean;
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
    const diffMinutes = th * 60 + tm - (fh * 60 + fm);
    if (diffMinutes <= 0) return '';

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
    const providers = PROVIDER_ORDER.filter((provider) =>
        trips.some((foundTrip) => foundTrip.provider === provider),
    );

    const rowsByTime = new Map<string, TripTableRow>();

    trips.forEach(({ provider, trip, fromStop, toStop }) => {
        const cell: TripTableCell = {
            arrivalTime: toStop.time,
            duration: toStop.time ? calcDuration(fromStop.time, toStop.time) : '',
            isSpecial: trip.isSpecial ?? false,
        };

        const row = rowsByTime.get(fromStop.time) ?? { time: fromStop.time, cells: {} };
        row.cells[provider] = [...(row.cells[provider] ?? []), cell];
        rowsByTime.set(fromStop.time, row);
    });

    const rows = [...rowsByTime.values()].sort((a, b) => a.time.localeCompare(b.time));

    return { from, to, providers, rows };
};
