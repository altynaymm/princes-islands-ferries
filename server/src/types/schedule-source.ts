import type { NormalizedSchedule } from './normalize-schedule';

// Birbirinden bağımsız yenilenen bir tarife kaynağı: genellikle taşıyıcı sitesindeki bir sayfa.
export type ScheduleSource = {
    id: string;
    load: () => Promise<NormalizedSchedule[]>;
};
