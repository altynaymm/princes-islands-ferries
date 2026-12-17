import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadSchedules } from '../services/load-schedules';
import { searchTrips } from '../services/search-trips';
import type { NormalizedSchedule, Trip } from '../types/normalize-schedule';

const createSchedule = (routeId: string, stops: Trip['stops'] = [
    { station: 'Bostancı', time: '08:00' },
    { station: 'Büyükada', time: '08:35' },
]): NormalizedSchedule => ({
    provider: 'sehirhatlari',
    routeId,
    days: [{ type: 'everyday', label: 'Her gün', trips: [{ stops }] }],
});

test('bir kaynak açılmazsa diğerleri yine yenilenir', async () => {
    const { schedules, failed } = await loadSchedules([
        { id: 'a', load: async () => [createSchedule('a')] },
        { id: 'b', load: async () => { throw new Error('503'); } },
    ]);

    assert.deepEqual(schedules.map((schedule) => schedule.routeId), ['a']);
    assert.deepEqual(failed, [{ id: 'b', error: '503' }]);
});

test('boş ya da hatalı tarifeyi kabul etmez', async () => {
    const { schedules, failed } = await loadSchedules([
        { id: 'empty', load: async () => [{ ...createSchedule('empty'), days: [] }] },
        { id: 'typo', load: async () => [createSchedule('typo', [{ station: 'A', time: '8.00' }, { station: 'B' }])] },
    ]);

    assert.equal(schedules.length, 0);
    assert.deepEqual(failed.map(({ id }) => id), ['empty', 'typo']);
});

test('arama, sonuçtaki en eski tarifenin tarihini verir', () => {
    const later = [{ station: 'Bostancı', time: '09:00' }, { station: 'Büyükada', time: '09:35' }];
    const result = searchTrips([
        { ...createSchedule('new'), updatedAt: '2026-12-17T10:00:00.000Z' },
        { ...createSchedule('old', later), updatedAt: '2026-12-10T10:00:00.000Z' },
        { ...createSchedule('unused', [{ station: 'X', time: '09:00' }, { station: 'Y' }]), updatedAt: '2026-01-01T10:00:00.000Z' },
    ], 'Bostancı', 'Büyükada');

    assert.equal(result.trips.length, 2);
    assert.equal(result.updatedAt, '2026-12-10T10:00:00.000Z');
});
