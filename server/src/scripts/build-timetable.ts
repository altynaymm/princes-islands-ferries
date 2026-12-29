import { refreshTimetable } from '../services/refresh/refresh-timetable';
import { SCHEDULE_SOURCES } from '../services/carriers/schedule-sources';
import { readTimetable, writeTimetable } from '../services/refresh/timetable-file';

const main = async (): Promise<void> => {
    const { routes, report } = await refreshTimetable(SCHEDULE_SOURCES, readTimetable());
    const { updatedCount, changed, failed } = report;
    if (updatedCount === 0) throw new Error('No site could be read; the timetable was not changed.');

    writeTimetable(routes);
    console.log(`${updatedCount} lines read, ${routes.length - updatedCount} lines kept as they were.`);
    console.log(changed.length > 0 ? `Lines with changed times: ${changed.join(', ')}` : 'No time changes.');
    failed.forEach(({ id, error }) => console.error(`Could not read: ${id} (${error})`));
};

main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
});
