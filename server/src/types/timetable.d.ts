import type { RunDay } from '../services/schedule/run-days';
import type { NormalizedSchedule } from './normalize-schedule';

// Uygulamanın indirdiği biçim: kaynakların yıldız, dipnot ve çizgileri burada anlamını bulmuş olur.
// time yoksa vapur uğrar ama saati bilinmez; hiç uğramadığı duraklar listede yer almaz.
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
