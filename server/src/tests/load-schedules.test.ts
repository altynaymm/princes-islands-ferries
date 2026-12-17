import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadSchedules } from '../services/load-schedules';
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
