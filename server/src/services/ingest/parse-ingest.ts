import type { NormalizedSchedule } from '../../types/normalize-schedule';
import { FERRY_ROUTES } from '../carriers/sehir-hatlari/config/routes-config';
import { assertValidSchedule } from '../schedule/validate-schedule';

const ROUTE_IDS = FERRY_ROUTES.map(({ id }) => id);

const isSehirHatlariSchedule = (value: unknown): value is NormalizedSchedule => {
    if (typeof value !== 'object' || value === null) return false;
    const { provider, routeId, days } = value as Record<string, unknown>;
    return provider === 'sehirhatlari' && ROUTE_IDS.includes(String(routeId)) && Array.isArray(days);
};

// Data from outside: only known Şehir Hatları lines with valid timetables are accepted.
// If even one line is invalid, none is saved.
export const parseIngest = (input: unknown): NormalizedSchedule[] => {
    const schedules = (input as { schedules?: unknown } | null)?.schedules;
    if (!Array.isArray(schedules) || schedules.length === 0) throw new Error('Tarife yok');

    schedules.forEach((schedule) => {
        if (!isSehirHatlariSchedule(schedule)) throw new Error('Bilinmeyen hat');
        assertValidSchedule(schedule);
    });
    const routeIds = schedules.map(({ routeId }) => routeId);
    if (new Set(routeIds).size !== routeIds.length) throw new Error('Aynı hat iki kez gönderildi');
    return schedules;
};
