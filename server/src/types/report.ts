export const REPORT_KINDS = ['wrong-time', 'not-running', 'wrong-stops', 'missing-trip'] as const;

export type ReportKind = (typeof REPORT_KINDS)[number];

// A mistake reported by a passenger. There's no free-text field, so no personal data or spam can be sent.
export type Report = {
    kind: ReportKind;
    from: string;
    to: string;
    // The trip time shown in the app.
    departureTime?: string;
    // The time posted at the pier.
    actualTime?: string;
};

export type StoredReport = Report & {
    id: number;
    receivedAt: string;
};
