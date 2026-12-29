import { fetchSiteJson } from '../services/monitoring/fetch-site-json';
import { fetchIssues, openIssue } from '../services/monitoring/github/issues';
import { createReportIssue, readLastReportId } from '../services/monitoring/reports/report-issue';
import type { StoredReport } from '../types/report';

const LABEL = 'tarife-bildirimi';

// Yolcuların yeni bildirimlerini tek bir GitHub kaydında toplar.
const main = async (): Promise<void> => {
    const [lastIssue] = await fetchIssues(LABEL, 'all');
    const lastId = readLastReportId(lastIssue?.body);
    const reports = await fetchSiteJson<StoredReport[]>(`/reports.json?after=${lastId}`);
    if (reports.length > 0) await openIssue(LABEL, createReportIssue(reports));
    console.log(`Yeni bildirim: ${reports.length}`);
};

main().catch((error) => {
    console.error(`::error::Bildirimler gönderilemedi: ${error.message}`);
    process.exitCode = 1;
});
