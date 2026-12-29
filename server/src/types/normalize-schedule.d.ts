export type NormalizedSchedule = {
    provider: 'mavimarmara' | 'sehirhatlari' | 'prens-tur';
    routeId: string;
    days: {
        label: string;
        trips: Trip[];
    }[];
};

// updatedAt: when the timetable was read from the carrier's site (ISO).
export type LoadedSchedule = NormalizedSchedule & { updatedAt: string };

export type Trip = {
    // A starred trip doesn't run on some days, see run-days.ts.
    isSpecial?: boolean;
    // time: null means the ferry doesn't call here; no time means it calls but the time isn't published.
    stops: { station: string; time?: string | null }[];
};
