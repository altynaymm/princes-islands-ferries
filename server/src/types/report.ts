export const REPORT_KINDS = ['wrong-time', 'not-running', 'wrong-stops', 'missing-trip'] as const;

export type ReportKind = (typeof REPORT_KINDS)[number];

// Yolcunun bildirdiği yanlış. Serbest yazı alanı yoktur: kişisel bilgi ya da reklam gönderilemez.
export type Report = {
    kind: ReportKind;
    from: string;
    to: string;
    // Uygulamadaki seferin saati.
    departureTime?: string;
    // İskelede yazan saat.
    actualTime?: string;
};

export type StoredReport = Report & {
    id: number;
    receivedAt: string;
};
