import type { RunDay } from "@/domain/trip";

const DAY_ORDER: readonly RunDay[] = ["weekday", "saturday", "holiday"];

const DESCRIPTIONS: Record<string, string> = {
  "weekday,saturday,holiday": "Her gün yapılır.",
  "weekday,saturday": "Pazar ve resmi tatil günleri yapılmaz.",
  "weekday": "Yalnızca hafta içi yapılır, resmi tatillerde yapılmaz.",
  "saturday,holiday": "Yalnızca hafta sonu ve resmi tatil günleri yapılır.",
  "saturday": "Yalnızca cumartesi günleri yapılır.",
  "holiday": "Yalnızca pazar ve resmi tatil günleri yapılır.",
  "weekday,holiday": "Cumartesi günleri yapılmaz.",
};

export const formatRunDays = (runDays: RunDay[]): string =>
  DESCRIPTIONS[DAY_ORDER.filter((day) => runDays.includes(day)).join(",")] ?? "";
