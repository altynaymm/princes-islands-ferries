import { appendFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { loadSchedules, type FailedSource } from '../services/load-schedules';
import { mergeTimetable } from '../services/merge-timetable';
import { fetchPreviousTimetable } from '../services/previous-timetable';
import { SCHEDULE_SOURCES } from '../services/schedule-sources';
import { buildTimetable } from '../services/timetable';

const OUTPUT_FILE = path.resolve(process.cwd(), '../public/timetable.json');

// GitHub'da okunamayan kaynakları görünür kılar ve sonraki adıma bildirir.
const reportFailures = (failed: FailedSource[]): void => {
    failed.forEach(({ id, error }) => console.error(`::error title=${id}::${error}`));

    const outputFile = process.env.GITHUB_OUTPUT;
    if (outputFile) appendFileSync(outputFile, `failed=${failed.map(({ id }) => id).join(',')}\n`);
};

const main = async (): Promise<void> => {
    const { schedules, failed } = await loadSchedules(SCHEDULE_SOURCES);
    const updatedAt = new Date().toISOString();
    const fresh = buildTimetable(schedules.map((schedule) => ({ ...schedule, updatedAt })));

    // Eski tarife yalnızca eksik varsa gerekir. O da okunamazsa hatları silmektense yayını durdururuz.
    const previous = failed.length > 0 ? await fetchPreviousTimetable(process.env.SITE_URL) : [];
    const routes = mergeTimetable(fresh, previous, failed);
    if (routes.length === 0) throw new Error('No timetable could be loaded');

    writeFileSync(OUTPUT_FILE, JSON.stringify(routes));
    reportFailures(failed);
    console.log(`${fresh.length} routes updated, ${routes.length - fresh.length} kept from before`);
};

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
