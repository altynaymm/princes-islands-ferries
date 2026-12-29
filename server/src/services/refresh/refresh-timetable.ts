import type { ScheduleSource } from '../../types/schedule-source';
import type { TimetableRoute } from '../../types/timetable';
import { loadSchedules, type FailedSource } from './load-schedules';
import { mergeTimetable } from './merge-timetable';
import { buildTimetable } from '../schedule/timetable';
import { findChangedRoutes } from './timetable-changes';

export type RefreshReport = {
    checkedAt: string;
    updatedCount: number;
    changed: string[];
    failed: FailedSource[];
};

export const refreshTimetable = async (
    sources: ScheduleSource[],
    previous: TimetableRoute[],
): Promise<{ routes: TimetableRoute[]; report: RefreshReport }> => {
    const { schedules, failed } = await loadSchedules(sources);
    const checkedAt = new Date().toISOString();
    const fresh = buildTimetable(schedules.map((schedule) => ({ ...schedule, updatedAt: checkedAt })));
    const routes = mergeTimetable(fresh, previous, failed);

    return {
        routes,
        report: { checkedAt, updatedCount: fresh.length, changed: findChangedRoutes(previous, routes), failed },
    };
};
