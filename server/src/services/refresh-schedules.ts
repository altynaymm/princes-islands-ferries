import { loadSchedules, type FailedSource } from './load-schedules';
import { saveSchedules } from './schedule-repository';
import { SCHEDULE_SOURCES } from './schedule-sources';

export type RefreshReport = {
    updated: number;
    failed: FailedSource[];
};

export const refreshSchedules = async (): Promise<RefreshReport> => {
    const { schedules, failed } = await loadSchedules(SCHEDULE_SOURCES);
    if (schedules.length > 0) await saveSchedules(schedules);

    return { updated: schedules.length, failed };
};
