import type { NormalizedSchedule } from './normalize-schedule';

// A timetable source refreshed independently of the others: usually one page on a carrier's site.
export type ScheduleSource = {
    id: string;
    load: () => Promise<NormalizedSchedule[]>;
};
