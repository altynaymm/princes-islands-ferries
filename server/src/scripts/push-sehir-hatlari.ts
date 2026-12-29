import type { ScheduleSource } from '../types/schedule-source';
import type { NormalizedSchedule } from '../types/normalize-schedule';
import { HttpError } from '../services/http/fetch-page';
import { sehirHatlariSources } from '../services/carriers/sehir-hatlari/source';
import { assertValidSchedule } from '../services/schedule/validate-schedule';

type Failure = { id: string; error: string };

// If the site refused or didn't answer, don't keep sending requests.
const isRefusal = (error: unknown): boolean =>
    error instanceof HttpError || (error instanceof Error && error.name === 'TimeoutError');

// Reads the pages one by one. A line with a broken page is skipped; if the site refuses, reading stops.
const loadPages = async (sources: ScheduleSource[]) => {
    const schedules: NormalizedSchedule[] = [];
    const failed: Failure[] = [];

    for (const { id, load } of sources) {
        try {
            const loaded = await load();
            loaded.forEach(assertValidSchedule);
            schedules.push(...loaded);
        } catch (error) {
            failed.push({ id, error: error instanceof Error ? error.message : String(error) });
            if (isRefusal(error)) break;
        }
    }
    return { schedules, failed };
};

const send = async (schedules: NormalizedSchedule[]): Promise<void> => {
    const response = await fetch(new URL('/ingest/sehirhatlari', process.env.SITE_URL), {
        method: 'POST',
        headers: { 'content-type': 'application/json', authorization: `Bearer ${process.env.INGEST_TOKEN}` },
        body: JSON.stringify({ schedules }),
    });
    if (!response.ok) throw new Error(`Worker responded with ${response.status}: ${await response.text()}`);
};

// Şehir Hatları refuses requests from outside Turkey, so the Cloudflare Worker can't read it.
// This script runs once a day on the Raspberry Pi at home, reads the pages and sends the timetable to the Worker.
const main = async (): Promise<void> => {
    const { schedules, failed } = await loadPages(sehirHatlariSources);
    failed.forEach(({ id, error }) => console.error(`Could not read: ${id} (${error})`));
    if (schedules.length > 0) await send(schedules);

    const sent = schedules.map(({ routeId }) => routeId).join(', ') || 'none';
    console.log(`${new Date().toISOString()} sent: ${sent}`);
    if (failed.length > 0) process.exitCode = 1;
};

main().catch((error) => {
    console.error(`${new Date().toISOString()} ${error.message}`);
    process.exitCode = 1;
});
