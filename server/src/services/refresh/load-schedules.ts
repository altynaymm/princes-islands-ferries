import type { NormalizedSchedule } from '../../types/normalize-schedule';
import type { ScheduleSource } from '../../types/schedule-source';
import { assertValidSchedule } from '../schedule/validate-schedule';

export type FailedSource = {
    id: string;
    error: string;
};

const loadSource = async ({ load }: ScheduleSource): Promise<NormalizedSchedule[]> => {
    const schedules = await load();
    schedules.forEach(assertValidSchedule);
    return schedules;
};

// If one source fails, the others are still refreshed.
export const loadSchedules = async (sources: ScheduleSource[]) => {
    const results = await Promise.allSettled(sources.map(loadSource));
    const schedules: NormalizedSchedule[] = [];
    const failed: FailedSource[] = [];

    results.forEach((result, index) => {
        if (result.status === 'fulfilled') schedules.push(...result.value);
        else failed.push({ id: sources[index].id, error: String(result.reason?.message ?? result.reason) });
    });

    return { schedules, failed };
};
