import { fetchSiteJson } from '../services/fetch-site-json';
import { fetchLastIssueBody, openIssue } from '../services/reports/github-issues';
import { createReportIssue, readLastReportId } from '../services/reports/report-issue';
import type { StoredReport } from '../types/report';

// Yolcuların yeni bildirimlerini tek bir GitHub kaydında toplar.
const main = async (): Promise<void> => {
    const lastId = readLastReportId(await fetchLastIssueBody());
    const reports = await fetchSiteJson<StoredReport[]>(`/reports.json?after=${lastId}`);
    if (reports.length > 0) await openIssue(createReportIssue(reports));
    console.log(`Yeni bildirim: ${reports.length}`);
};

main().catch((error) => {
    console.error(`::error::Bildirimler gönderilemedi: ${error.message}`);
    process.exitCode = 1;
});
