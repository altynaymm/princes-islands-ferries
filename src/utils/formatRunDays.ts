import type { RunDay } from "@/types/schedule";

const LABELS: Record<string, string> = {
    "weekday,saturday": "кроме вс. и праздников",
    "weekday": "только будни",
    "saturday,holiday": "только выходные и праздники",
    "holiday": "только вс. и праздники",
};

// Для ежедневных рейсов возвращает null — их подписывать не нужно.
export const formatRunDays = (runDays: RunDay[]): string | null =>
    LABELS[runDays.join(",")] ?? null;
