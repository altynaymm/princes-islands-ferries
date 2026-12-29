import type { Journey } from "./journey";
import type { Trip } from "./trip";

export type ReportKind = "wrong-time" | "not-running" | "wrong-stops" | "missing-trip";

// Same format as server/src/types/report.ts on the server.
export type Report = Journey & {
  kind: ReportKind;
  // The trip time shown in the app.
  departureTime?: string;
  // The time posted at the pier.
  actualTime?: string;
};

// What the report is about: one trip, or the whole list when there's no departureTime.
export type ReportSubject = Journey & Pick<Report, "departureTime">;

// Where the asked time goes in the report.
export type TimeQuestion = {
  field: "departureTime" | "actualTime";
  isRequired: boolean;
};

export const getTripSubject = ({ stops, fromIndex, toIndex, departureTime }: Trip) => ({
  from: stops[fromIndex].station,
  to: stops[toIndex].station,
  departureTime,
});

export const canSendReport = (question: TimeQuestion | undefined, time: string): boolean =>
  !question?.isRequired || time !== "";

export const createReport = (
  subject: ReportSubject,
  kind: ReportKind,
  question: TimeQuestion | undefined,
  time: string,
): Report => ({ ...subject, kind, ...(question && time && { [question.field]: time }) });
