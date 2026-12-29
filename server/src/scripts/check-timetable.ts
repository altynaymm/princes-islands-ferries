import { fetchSiteJson } from '../services/monitoring/fetch-site-json';
import { findStaleRoutes } from '../services/monitoring/find-stale-routes';
import { closeIssue, fetchIssues, openIssue } from '../services/monitoring/github/issues';
import type { RefreshReport } from '../services/refresh/refresh-timetable';
import { compareIssues } from '../services/monitoring/stale/compare-issues';
import { createStaleIssues } from '../services/monitoring/stale/stale-issue';
import type { TimetableRoute } from '../types/timetable';

const LABEL = 'tarife-sorunu';

// Yenilenemeyen her taşıyıcı için GitHub'da bir kayıt açık tutar.
const main = async (): Promise<void> => {
    const routes = await fetchSiteJson<TimetableRoute[]>('/timetable.json');
    if (routes.length === 0) throw new Error('Yayındaki tarife boş.');

    const { failed } = await fetchSiteJson<Partial<RefreshReport>>('/status.json');
    const staleRoutes = findStaleRoutes(routes, new Date());
    const { toOpen, toClose } = compareIssues(
        await fetchIssues(LABEL, 'open'),
        createStaleIssues(staleRoutes, failed ?? []),
    );

    for (const draft of toOpen) await openIssue(LABEL, draft);
    for (const issue of toClose) await closeIssue(issue, 'Tarife yeniden okunuyor.');
    console.log(`Eskiyen hat: ${staleRoutes.length}, açılan kayıt: ${toOpen.length}, kapanan kayıt: ${toClose.length}`);
};

// Buraya düşerse uygulamanın kendisine ya da GitHub'a ulaşılamamıştır: görev başarısız olur.
main().catch((error) => {
    console.error(`::error::Tarife kontrol edilemedi: ${error.message}`);
    process.exitCode = 1;
});
