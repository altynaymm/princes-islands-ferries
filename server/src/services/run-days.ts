// 'holiday' = воскресенье и официальные праздники: перевозчики всегда
// публикуют для них одно и то же расписание.
export type RunDay = 'weekday' | 'saturday' | 'holiday';

export const RUN_DAYS: readonly RunDay[] = ['weekday', 'saturday', 'holiday'];

type RunDaysInput = {
    provider: string;
    dayLabel?: string;
    isSpecial: boolean;
};

const daysFromLabel = (label = ''): RunDay[] => {
    const l = label.toLocaleLowerCase('tr');

    if (l.includes('her gün')) return [...RUN_DAYS];

    const days = new Set<RunDay>();
    if (l.includes('hafta içi')) days.add('weekday');
    if (l.includes('cumartesi')) days.add('saturday');
    if (l.includes('pazar') || l.includes('tatil')) days.add('holiday');
    if (l.includes('hafta sonu')) {
        days.add('saturday');
        days.add('holiday');
    }

    return days.size > 0 ? RUN_DAYS.filter((day) => days.has(day)) : [...RUN_DAYS];
};

// Звёздочка в расписании значит "рейс НЕ выполняется":
// Şehir Hatları и Mavi Marmara — по воскресеньям и праздникам,
// Prens Tur — ещё и по субботам ("hafta sonları ve tatil günleri yapılmaz").
const excludedByStar = (provider: string): RunDay[] =>
    provider === 'prens-tur' ? ['saturday', 'holiday'] : ['holiday'];

export const getRunDays = ({ provider, dayLabel, isSpecial }: RunDaysInput): RunDay[] => {
    const days = daysFromLabel(dayLabel);
    if (!isSpecial) return days;

    const excluded = excludedByStar(provider);
    return days.filter((day) => !excluded.includes(day));
};
