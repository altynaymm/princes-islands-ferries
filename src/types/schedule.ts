export type Stop = {
    station: string;
    time?: string | null;
};

export type Trip = {
    isSpecial?: boolean;
    stops: Stop[];
};

export type DaySchedule = {
    type: 'everyday' | 'weekday' | 'weekend' | 'custom';
    label: string;
    trips: Trip[];
};

export type NormalizedSchedule = {
    provider: 'mavimarmara' | 'sehirhatlari' | 'prens-tur';
    routeId: string;
    days: DaySchedule[];
};