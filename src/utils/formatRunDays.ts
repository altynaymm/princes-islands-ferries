import type { RunDay } from "@/types/schedule";

const LABELS: Record<string, string> = {
    "weekday,saturday": "pazar ve tatil hariç",
    "weekday": "yalnızca hafta içi",
    "saturday,holiday": "yalnızca hafta sonu ve tatil",
    "holiday": "yalnızca pazar ve tatil",
};

// Для ежедневных рейсов возвращает null — их подписывать не нужно.
export const formatRunDays = (runDays: RunDay[]): string | null =>
    LABELS[runDays.join(",")] ?? null;
