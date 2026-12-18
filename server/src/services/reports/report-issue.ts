import type { StoredReport } from '../../types/report';
import { describeReport } from './describe-report';

export type ReportIssue = {
    title: string;
    body: string;
};

const LAST_REPORT = /<!-- son-bildirim: (\d+) -->/;

// Aynı yanlışı bildirenler tek satırda toplanır.
const summarize = (reports: StoredReport[]): string[] => {
    const counts = new Map<string, number>();
    reports.map(describeReport).forEach((text) => counts.set(text, (counts.get(text) ?? 0) + 1));
    return [...counts].map(([text, count]) => (count > 1 ? `${text} (${count} bildirim)` : text));
};

// Son bildirimin numarası kaydın içinde görünmeden durur; sonraki çalışma kaldığı yeri oradan bulur.
export const createReportIssue = (reports: StoredReport[]): ReportIssue => {
    const problems = summarize(reports);
    const lastId = Math.max(...reports.map(({ id }) => id));

    return {
        title: problems.length === 1 ? problems[0] : `${problems.length} yeni tarife bildirimi`,
        body: [
            ...problems.map((problem) => `- ${problem}`),
            '',
            'Uygulamadaki saatler kendiliğinden değişmez. Taşıyıcının tarifesiyle karşılaştır, işin bitince bu kaydı kapat.',
            '',
            `<!-- son-bildirim: ${lastId} -->`,
        ].join('\n'),
    };
};

export const readLastReportId = (body: string | null | undefined): number =>
    Number(body?.match(LAST_REPORT)?.[1] ?? 0);
