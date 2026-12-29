import { fetchSiteJson } from '../services/monitoring/fetch-site-json';
import { findStaleRoutes } from '../services/monitoring/find-stale-routes';
import { closeIssue, fetchIssues, openIssue } from '../services/monitoring/github/issues';
import type { RefreshReport } from '../services/refresh/refresh-timetable';
import { compareIssues } from '../services/monitoring/stale/compare-issues';
import { createStaleIssues } from '../services/monitoring/stale/stale-issue';
import type { TimetableRoute } from '../types/timetable';

const LABEL = 'tarife-sorunu';

// Keeps one GitHub issue open for every carrier that can't be refreshed.
const main = async (): Promise<void> => {
    const routes = await fetchSiteJson<TimetableRoute[]>('/timetable.json');
    if (routes.length === 0) throw new Error('The live timetable is empty.');

    const { failed } = await fetchSiteJson<Partial<RefreshReport>>('/status.json');
    const staleRoutes = findStaleRoutes(routes, new Date());
    const { toOpen, toClose } = compareIssues(
        await fetchIssues(LABEL, 'open'),
        createStaleIssues(staleRoutes, failed ?? []),
    );

    for (const draft of toOpen) await openIssue(LABEL, draft);
    for (const issue of toClose) await closeIssue(issue, 'Tarife yeniden okunuyor.');
    console.log(`Stale lines: ${staleRoutes.length}, issues opened: ${toOpen.length}, issues closed: ${toClose.length}`);
};

// Getting here means the app itself or GitHub couldn't be reached: the job fails.
main().catch((error) => {
    console.error(`::error::Tarife kontrol edilemedi: ${error.message}`);
    process.exitCode = 1;
});
