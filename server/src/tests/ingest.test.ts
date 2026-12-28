import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseIngest } from '../services/ingest/parse-ingest';

const createSchedule = (changes: object = {}) => ({
    provider: 'sehirhatlari',
    routeId: 'maltepe-adalar',
    days: [{ type: 'weekday', label: 'Hafta içi', trips: [{ stops: [{ station: 'Maltepe', time: '09:15' }, { station: 'Büyükada', time: '09:35' }] }] }],
    ...changes,
});

test('bilinen Şehir Hatları hattının geçerli tarifesini kabul eder', () => {
    assert.equal(parseIngest({ schedules: [createSchedule()] }).length, 1);
});

test('başka taşıyıcıyı, bilinmeyen hattı, boş ya da bozuk tarifeyi reddeder', () => {
    const invalid = [
        null,
        {},
        { schedules: [] },
        { schedules: [createSchedule({ provider: 'mavimarmara' })] },
        { schedules: [createSchedule({ routeId: 'baska-hat' })] },
        { schedules: [createSchedule({ days: [] })] },
        { schedules: [createSchedule({ days: [{ type: 'weekday', label: 'x', trips: [{ stops: [{ station: 'A', time: '25:00' }, { station: 'B', time: '09:00' }] }] }] })] },
        { schedules: [createSchedule(), createSchedule()] },
    ];
    invalid.forEach((input) => assert.throws(() => parseIngest(input)));
});

test('bir hat bozuksa hiçbirini kabul etmez', () => {
    assert.throws(() => parseIngest({ schedules: [createSchedule(), createSchedule({ routeId: 'kabatas-adalar', days: [] })] }));
});
