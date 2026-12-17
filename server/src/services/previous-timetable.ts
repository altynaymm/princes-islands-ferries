import type { TimetableRoute } from '../types/timetable';

// İlk yayında site ya da dosya henüz yoktur; bu bir hata değildir.
export const fetchPreviousTimetable = async (siteUrl?: string): Promise<TimetableRoute[]> => {
    if (!siteUrl) return [];

    const response = await fetch(new URL('/timetable.json', siteUrl));
    if (response.status === 404) return [];
    if (!response.ok) throw new Error(`Previous timetable responded with ${response.status}`);
    return (await response.json()) as TimetableRoute[];
};
