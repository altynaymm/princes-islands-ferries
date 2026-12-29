import { test } from 'node:test';
import assert from 'node:assert/strict';
import { findChangedRoutes } from '../services/refresh/timetable-changes';
import type { TimetableRoute } from '../types/timetable';

const createRoute = (routeId: string, time: string, updatedAt: string): TimetableRoute => ({
    provider: 'mavimarmara',
    routeId,
    updatedAt,
    lineName: 'Test',
    trips: [{ runDays: ['weekday'], stops: [{ station: 'Bostancı', time }, { station: 'Büyükada' }] }],
});

test('yalnızca saati değişen ve yeni eklenen hatları bildirir', () => {
    const previous = [createRoute('a', '08:00', 'dün'), createRoute('b', '09:00', 'dün')];
    const next = [createRoute('a', '08:00', 'bugün'), createRoute('b', '09:05', 'bugün'), createRoute('c', '10:00', 'bugün')];

    assert.deepEqual(findChangedRoutes(previous, next), ['mavimarmara-b', 'mavimarmara-c']);
});
