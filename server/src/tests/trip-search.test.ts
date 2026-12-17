import { test } from 'node:test';
import assert from 'node:assert/strict';
import { findTrips } from '../services/trip-search';
import { buildTripTable } from '../services/trip-table';
import type { NormalizedSchedule, Trip } from '../types/normalize-schedule';

const RING = ['Bostancı', 'Kınalıada', 'Burgazada', 'Heybeliada', 'Büyükada', 'Bostancı'];
const trip = (stations: string[], row: string): Trip => ({
    stops: row.split(' ').map((time, i) => ({ station: stations[i], time: time === '-' ? null : time })),
});
const route = (
    provider: NormalizedSchedule['provider'],
    days: [label: string, trips: Trip[]][],
    routeId = 'test',
): NormalizedSchedule => ({
    provider,
    routeId,
    days: days.map(([label, trips]) => ({ type: 'custom', label, trips })),
});

const WEEK = 'HAFTA İÇİ VE CUMARTESİ GÜNLERİ';
const SUNDAY = 'PAZAR VE TATİL GÜNLERİ';

test('не показывает рейс, который не заходит на станцию назначения', () => {
    const ring = route('sehirhatlari', [[WEEK, [trip(RING, '08:20 08:45 09:00 - - 09:35')]]]);
    assert.deepEqual(findTrips([ring], 'Bostancı', 'Büyükada'), []);
    assert.equal(findTrips([ring], 'Bostancı', 'Burgazada').length, 1);
});

test('находит обратный рейс на кольцевой линии', () => {
    const ring = route('sehirhatlari', [[WEEK, [trip(RING, '15:10 15:35 15:50 16:05 16:20 16:55')]]]);
    const [found] = findTrips([ring], 'Büyükada', 'Bostancı');
    assert.equal(found.fromStop.time, '16:20');
    assert.equal(found.toStop.time, '16:55');
});

test('сохраняет дни рейса и объединяет их у повторов', () => {
    const ring = route('sehirhatlari', [
        [WEEK, [trip(RING, '02:00 02:25 02:40 02:55 03:10 03:45'), trip(RING, '09:25 09:50 10:05 10:20 10:35 11:10')]],
        [SUNDAY, [trip(RING, '02:00 02:25 02:40 02:55 03:10 03:45')]],
    ]);
    const found = findTrips([ring], 'Bostancı', 'Büyükada');
    assert.deepEqual(found.map((f) => [f.fromStop.time, f.runDays]), [
        ['02:00', ['weekday', 'saturday', 'holiday']],
        ['09:25', ['weekday', 'saturday']],
    ]);
});

test('Tuzla: суббота относится к выходным', () => {
    const tuzla = route('sehirhatlari', [['Cumartesi, Pazar ve Resmi Tatil Günleri', [trip(['Tuzla', 'Büyükada'], '09:00 10:00')]]]);
    assert.deepEqual(findTrips([tuzla], 'Tuzla', 'Büyükada')[0].runDays, ['saturday', 'holiday']);
});

test('звёздочка: рейс не ходит по воскресеньям, у Prens Tur — и по субботам', () => {
    const starred: Trip = { isSpecial: true, stops: [{ station: 'A', time: '07:10' }, { station: 'B' }] };
    const days = (provider: NormalizedSchedule['provider']) =>
        findTrips([route(provider, [['Her gün', [starred]]])], 'A', 'B')[0].runDays;
    assert.deepEqual(days('mavimarmara'), ['weekday', 'saturday']);
    assert.deepEqual(days('prens-tur'), ['weekday']);

    const maltepe = route('sehirhatlari', [['Her gün', [{ stops: [{ station: 'A', time: '06:45 *' }, { station: 'B', time: '07:05 *' }] }]]]);
    const [found] = findTrips([maltepe], 'A', 'B');
    assert.equal(found.fromStop.time, '06:45');
    assert.deepEqual(found.runDays, ['weekday', 'saturday']);
});

test('Mavi Marmara: прибытие неизвестно, но рейс показываем', () => {
    const mavi = route('mavimarmara', [['Her gün', [{ stops: [{ station: 'Bostancı', time: '08:00' }, { station: 'Büyükada' }] }]]]);
    const [found] = findTrips([mavi], 'Bostancı', 'Büyükada');
    assert.equal(found.toStop.time, undefined);
});

test('Mavi Marmara: закончившиеся сезонные рейсы (**) не показываем', () => {
    const mavi = route('mavimarmara', [['Her gün', [{ isSpecial: true, stops: [{ station: 'Bostancı', time: '*22:05' }, { station: 'Kınalıada' }] }]]]);
    assert.deepEqual(findTrips([mavi], 'Bostancı', 'Kınalıada'), []);
});

test('таблица: Prens Tur виден, длительность через полночь считается', () => {
    const prens = route('prens-tur', [['Her gün', [trip(['Kartal', 'Büyükada'], '07:15 07:40')]]]);
    const night = route('sehirhatlari', [[WEEK, [trip(['Kartal', 'Büyükada'], '23:30 00:05')]]]);
    const table = buildTripTable(findTrips([prens, night], 'Kartal', 'Büyükada'), 'Kartal', 'Büyükada');
    assert.deepEqual(table.providers, ['sehirhatlari', 'prens-tur']);
    assert.equal(table.rows[0].cells['prens-tur']?.[0].duration, '25 мин');
    assert.equal(table.rows[1].cells['sehirhatlari']?.[0].duration, '35 мин');
});
