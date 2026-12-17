export type RunDay = "weekday" | "saturday" | "holiday";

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
