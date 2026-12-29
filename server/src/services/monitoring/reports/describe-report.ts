import type { Report, ReportKind } from '../../../types/report';

const describeProblem: Record<ReportKind, (report: Report) => string> = {
    'wrong-time': ({ actualTime }) =>
        actualTime ? `iskelede ${actualTime} yazıyor` : 'iskelede başka saat yazıyor',
    'not-running': () => 'bu sefer yapılmıyor',
    'wrong-stops': () => 'duraklar yanlış',
    'missing-trip': ({ actualTime }) => `${actualTime ?? 'bir'} seferi listede yok`,
};

export const describeReport = (report: Report): string => {
    const { kind, from, to, departureTime } = report;
    const trip = [`${from} → ${to}`, departureTime].filter(Boolean).join(' ');
    return `${trip}: ${describeProblem[kind](report)}`;
};
