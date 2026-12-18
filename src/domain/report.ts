import type { Journey } from "./journey";
import type { Trip } from "./trip";

export type ReportKind = "wrong-time" | "not-running" | "wrong-stops" | "missing-trip";

// Biçimi sunucudaki server/src/types/report.ts ile aynıdır.
export type Report = Journey & {
  kind: ReportKind;
  // Uygulamadaki seferin saati.
  departureTime?: string;
  // İskelede yazan saat.
  actualTime?: string;
};

// Bildirimin konusu: tek bir sefer ya da departureTime yoksa bütün liste.
export type ReportSubject = Journey & Pick<Report, "departureTime">;

// Sorulan saatin bildirimde yazılacağı yer.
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
