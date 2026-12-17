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
