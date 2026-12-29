import type { RunDay } from '../services/schedule/run-days';
import type { NormalizedSchedule } from './normalize-schedule';

// The format the app downloads: the sources' stars, footnotes and dashes are already resolved here.
// No time: the ferry calls but the time is unknown. Piers it doesn't call at aren't listed.
export type TimetableStop = {
    station: string;
    time?: string;
    isEstimated?: boolean;
};

export type TimetableTrip = {
    runDays: RunDay[];
    stops: TimetableStop[];
};

export type TimetableRoute = {
    provider: NormalizedSchedule['provider'];
    routeId: string;
    lineName: string;
    updatedAt: string;
    trips: TimetableTrip[];
};
