import { refreshTimetable } from '../services/refresh/refresh-timetable';
import { SCHEDULE_SOURCES } from '../services/carriers/schedule-sources';
import { readTimetable, writeTimetable } from '../services/refresh/timetable-file';

const main = async (): Promise<void> => {
    const { routes, report } = await refreshTimetable(SCHEDULE_SOURCES, readTimetable());
    const { updatedCount, changed, failed } = report;
    if (updatedCount === 0) throw new Error('Hiçbir site okunamadı, tarife değiştirilmedi.');

    writeTimetable(routes);
    console.log(`${updatedCount} hat okundu, ${routes.length - updatedCount} hat eski haliyle kaldı.`);
    console.log(changed.length > 0 ? `Saati değişen hatlar: ${changed.join(', ')}` : 'Saatlerde değişiklik yok.');
    failed.forEach(({ id, error }) => console.error(`Okunamadı: ${id} (${error})`));
};

main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
});
