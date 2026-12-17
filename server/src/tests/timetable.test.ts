import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildTimetable } from '../services/timetable';
import type { NormalizedSchedule, LoadedSchedule, Trip } from '../types/normalize-schedule';

const createSchedule = (
    provider: NormalizedSchedule['provider'],
    routeId: string,
    trips: Trip[],
    label = 'Her gün',
): LoadedSchedule => ({
    provider,
    routeId,
    updatedAt: '2026-12-17T15:00:00.000Z',
    days: [{ type: 'custom', label, trips }],
});
const sail = (time: string, ...stations: string[]): Trip => ({
    stops: stations.map((station, index) => (index === 0 ? { station, time } : { station })),
});
const getTimes = (...schedules: LoadedSchedule[]) =>
    buildTimetable(schedules)[0].trips.map(({ stops }) => stops.map((stop) => stop.time));

test('vapurun uğramadığı iskeleyi çıkarır, hat adını ekler', () => {
    const [route] = buildTimetable([
        createSchedule('sehirhatlari', 'kabatas-adalar', [
            { stops: [{ station: 'Kabataş', time: '06:45' }, { station: 'Eminönü', time: null }, { station: 'Kadıköy', time: '07:10' }] },
        ]),
    ]);

    assert.equal(route.lineName, 'Kabataş – Adalar');
    assert.deepEqual(route.trips[0].stops, [{ station: 'Kabataş', time: '06:45' }, { station: 'Kadıköy', time: '07:10' }]);
});

test('yıldız ve gün başlığını doğru günlere çevirir', () => {
    const starred: Trip = { isSpecial: true, stops: [{ station: 'A', time: '07:10' }, { station: 'B', time: '07:30' }] };
    const getDays = (provider: NormalizedSchedule['provider'], trip: Trip, label?: string) =>
        buildTimetable([createSchedule(provider, 'x', [trip], label)])[0].trips[0].runDays;
    const plain = { ...starred, isSpecial: false };

    assert.deepEqual(getDays('mavimarmara', starred), ['weekday', 'saturday']);
    assert.deepEqual(getDays('prens-tur', starred), ['weekday']);
    assert.deepEqual(getDays('sehirhatlari', plain, 'HAFTA İÇİ VE CUMARTESİ GÜNLERİ'), ['weekday', 'saturday']);
    assert.deepEqual(getDays('sehirhatlari', plain, 'SADECE PAZAR VE TATİL GÜNLERİ'), ['holiday']);
    assert.deepEqual(getDays('sehirhatlari', plain, 'Sadece Cumartesi, Pazar ve Resmi Tatil Günleri'), ['saturday', 'holiday']);
});

test('süresi dolmuş eski "**" kayıtlarını almaz', () => {
    assert.deepEqual(getTimes(createSchedule('mavimarmara', 'x', [sail('*22:05', 'Bostancı', 'Kınalıada')])), []);
});

test('Mavi Marmara varışını yayınlanan süreden hesaplar ve işaretler', () => {
    const [route] = buildTimetable([
        createSchedule('mavimarmara', 'bostanci-buyukada', [sail('16:20', 'Bostancı', 'Büyükada', 'Heybeliada')]),
    ]);

    assert.deepEqual(route.trips[0].stops, [
        { station: 'Bostancı', time: '16:20' },
        { station: 'Büyükada', time: '16:55', isEstimated: true },
        { station: 'Heybeliada', time: '17:10', isEstimated: true },
    ]);
});

test('vapur iskeleden daha erken kalkıyorsa o saati alır', () => {
    const outbound = createSchedule('mavimarmara', 'bostanci-buyukada', [sail('17:30', 'Bostancı', 'Heybeliada', 'Büyükada')]);
    const inbound = createSchedule('mavimarmara', 'buyukada-bostanci', [sail('18:15', 'Büyükada', 'Bostancı')]);

    assert.deepEqual(getTimes(outbound), [['17:30', '18:00', '18:20']]);
    assert.deepEqual(getTimes(outbound, inbound), [['17:30', '18:00', '18:15']]);
});

test('Bostancı varışını başka vapurun kalkışına göre değiştirmez', () => {
    const inbound = createSchedule('mavimarmara', 'buyukada-bostanci', [sail('14:05', 'Büyükada', 'Heybeliada', 'Bostancı')]);
    const other = createSchedule('mavimarmara', 'bostanci-buyukada', [sail('14:45', 'Bostancı', 'Büyükada')]);

    assert.deepEqual(getTimes(inbound, other), [['14:05', '14:20', '14:50']]);
});

test('gece yarısını geçen varışı ve bilinmeyen yolu doğru işler', () => {
    assert.deepEqual(
        getTimes(createSchedule('mavimarmara', 'x', [sail('23:30', 'Bostancı', 'Büyükada'), sail('10:00', 'Bostancı', 'Sedef Adası')])),
        [['23:30', '00:05'], ['10:00', undefined]],
    );
});
