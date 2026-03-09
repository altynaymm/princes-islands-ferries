export type Route = {
    id: string;
    slug: string;
};

export type ScheduleParser<T> = (slug: string) => Promise<T>;

export type FerryScheduleSuccess<T> = {
    routeId: string;
    schedule: T;
};

export type FerryScheduleFailure = {
    routeId: string;
    error: string;
};

export type FerryScheduleServiceResult<T> = {
    success: FerryScheduleSuccess<T>[];
    failed: FerryScheduleFailure[];
};
