// 'holiday' = Sundays and official holidays: carriers always publish one timetable for both.
export type RunDay = 'weekday' | 'saturday' | 'holiday';

export const RUN_DAYS: readonly RunDay[] = ['weekday', 'saturday', 'holiday'];

type RunDaysInput = {
    provider: string;
    dayLabel?: string;
    isSpecial: boolean;
};

const DAY_WORDS: [word: string, days: readonly RunDay[]][] = [
    ['her gün', RUN_DAYS],
    ['hafta içi', ['weekday']],
    ['hafta sonu', ['saturday', 'holiday']],
    ['cumartesi', ['saturday']],
    ['pazar', ['holiday']],
    ['tatil', ['holiday']],
];

// "Hafta içi ve Cumartesi günleri" → ['weekday', 'saturday']. An unknown label gives [].
export const readDayLabel = (label: string): RunDay[] => {
    const l = label.toLocaleLowerCase('tr');
    const days = new Set(DAY_WORDS.filter(([word]) => l.includes(word)).flatMap(([, days]) => days));
    return RUN_DAYS.filter((day) => days.has(day));
};

// A star means the trip does NOT run on some days:
// Şehir Hatları and Mavi Marmara on Sundays and holidays,
// Prens Tur on Saturdays too ("hafta sonları ve tatil günleri yapılmaz").
const excludedByStar = (provider: string): RunDay[] =>
    provider === 'prens-tur' ? ['saturday', 'holiday'] : ['holiday'];

export const getRunDays = ({ provider, dayLabel = '', isSpecial }: RunDaysInput): RunDay[] => {
    const labelled = readDayLabel(dayLabel);
    const days = labelled.length > 0 ? labelled : [...RUN_DAYS];
    if (!isSpecial) return days;

    const excluded = excludedByStar(provider);
    return days.filter((day) => !excluded.includes(day));
};
