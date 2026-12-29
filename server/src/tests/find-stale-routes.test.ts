import { test } from 'node:test';
import assert from 'node:assert/strict';
import { findStaleRoutes } from '../services/monitoring/find-stale-routes';
import type { TimetableRoute } from '../types/timetable';

const createRoute = (routeId: string, updatedAt: string): TimetableRoute => ({
    provider: 'prens-tur',
    routeId,
    updatedAt,
    lineName: 'Kartal – Adalar',
    trips: [],
});

test('yalnızca bir günden uzun süredir yenilenmeyen hatları bulur', () => {
    const routes = [
        createRoute('yeni', '2026-12-17T14:00:00.000Z'),
        createRoute('birkac-deneme-kacti', '2026-12-16T20:30:00.000Z'),
        createRoute('eski', '2026-12-16T14:00:00.000Z'),
    ];
    const stale = findStaleRoutes(routes, new Date('2026-12-17T18:00:00.000Z'));

    assert.deepEqual(stale.map(({ routeId }) => routeId), ['eski']);
});
