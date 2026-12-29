import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mergeTimetable, pickNewest } from '../services/refresh/merge-timetable';
import type { TimetableRoute } from '../types/timetable';

const createRoute = (provider: TimetableRoute['provider'], routeId: string, updatedAt: string): TimetableRoute => ({
    provider,
    routeId,
    updatedAt,
    lineName: 'Test',
    trips: [],
});
const summarize = (routes: TimetableRoute[]) => routes.map(({ routeId, updatedAt }) => `${routeId} ${updatedAt}`);

const previous = [
    createRoute('mavimarmara', 'a', 'eski'),
    createRoute('mavimarmara', 'b', 'eski'),
    createRoute('mavimarmara', 'kaldirilan', 'eski'),
    createRoute('prens-tur', 'gidis', 'eski'),
    createRoute('prens-tur', 'donus', 'eski'),
];

test('okunamayan hattı eski tarihiyle tutar, kaldırılan hattı geri getirmez', () => {
    const fresh = [createRoute('mavimarmara', 'a', 'yeni')];
    const routes = mergeTimetable(fresh, previous, [{ id: 'mavimarmara-b', error: '503' }]);

    assert.deepEqual(summarize(routes), ['a yeni', 'b eski']);
});

test('tek kaynaktan gelen bütün hatları tutar', () => {
    const routes = mergeTimetable([], previous, [{ id: 'prens-tur', error: 'görsel yok' }]);
    assert.deepEqual(summarize(routes), ['gidis eski', 'donus eski']);
});

test('iki tarifeden her hattın daha yeni kaydını seçer', () => {
    const stored = [createRoute('mavimarmara', 'a', '2026-12-10'), createRoute('mavimarmara', 'b', '2026-12-17')];
    const bundled = [createRoute('mavimarmara', 'a', '2026-12-15'), createRoute('mavimarmara', 'b', '2026-12-01')];

    assert.deepEqual(summarize(pickNewest(stored, bundled)), ['a 2026-12-15', 'b 2026-12-17']);
});
