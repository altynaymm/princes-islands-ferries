import { loadSchedules } from '../services/load-schedules';
import { mergeTimetable } from '../services/merge-timetable';
import { SCHEDULE_SOURCES } from '../services/schedule-sources';
import { buildTimetable } from '../services/timetable';
import { findChangedRoutes } from '../services/timetable-changes';
import { readTimetable, writeTimetable } from '../services/timetable-file';

const main = async (): Promise<void> => {
    const { schedules, failed } = await loadSchedules(SCHEDULE_SOURCES);
    if (schedules.length === 0) throw new Error('Hiçbir site okunamadı, tarife değiştirilmedi.');

    const updatedAt = new Date().toISOString();
    const fresh = buildTimetable(schedules.map((schedule) => ({ ...schedule, updatedAt })));
    const previous = readTimetable();
    const next = mergeTimetable(fresh, previous, failed);
    writeTimetable(next);

    const changed = findChangedRoutes(previous, next);
    console.log(`${fresh.length} hat okundu, ${next.length - fresh.length} hat eski haliyle kaldı.`);
    console.log(changed.length > 0 ? `Saati değişen hatlar: ${changed.join(', ')}` : 'Saatlerde değişiklik yok.');
    failed.forEach(({ id, error }) => console.error(`Okunamadı: ${id} (${error})`));
};

main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
});
