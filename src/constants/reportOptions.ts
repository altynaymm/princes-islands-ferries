import type { ReportKind, TimeQuestion } from "@/domain/report";

export type ReportOption = {
  kind: ReportKind;
  label: string;
  timeQuestion?: TimeQuestion & { label: string };
};

// Sefer detayından bildirirken: hangi sefer olduğu bellidir.
export const TRIP_REPORT_OPTIONS: ReportOption[] = [
  {
    kind: "wrong-time",
    label: "İskelede başka saat yazıyor",
    timeQuestion: { label: "İskelede yazan saat (istersen)", field: "actualTime", isRequired: false },
  },
  { kind: "not-running", label: "Bu sefer yapılmıyor" },
  { kind: "wrong-stops", label: "Duraklar yanlış" },
];

// Listenin sonundan bildirirken: sefer saatiyle sorulur.
export const LIST_REPORT_OPTIONS: ReportOption[] = [
  {
    kind: "missing-trip",
    label: "Listede olmayan bir sefer var",
    timeQuestion: { label: "Olmayan sefer saat kaçta?", field: "actualTime", isRequired: true },
  },
  {
    kind: "wrong-time",
    label: "Bir seferin saati yanlış",
    timeQuestion: { label: "Listede yazan saat", field: "departureTime", isRequired: true },
  },
  {
    kind: "not-running",
    label: "Listedeki bir sefer yapılmıyor",
    timeQuestion: { label: "Listede yazan saat", field: "departureTime", isRequired: true },
  },
];
