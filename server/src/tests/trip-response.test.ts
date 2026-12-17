import { test } from 'node:test';
import assert from 'node:assert/strict';
import { findTrips } from '../services/trip-search';
import { toTripResponse } from '../services/trip-response';
import type { NormalizedSchedule, Trip } from '../types/normalize-schedule';

const search = (
    provider: NormalizedSchedule['provider'],
    routeId: string,
    stops: Trip['stops'],
    from: string,
    to: string,
) =>
    findTrips([{ provider, routeId, days: [{ type: 'everyday', label: 'Her gün', trips: [{ stops }] }] }], from, to)
        .map(toTripResponse);

test('hat adını, süreyi ve durakları döndürür', () => {
    const [trip] = search('sehirhatlari', 'bostanci-adalar-ring', [
        { station: 'Bostancı', time: '21:45' },
        { station: 'Kınalıada', time: '22:10' },
        { station: 'Büyükada', time: '22:55' },
    ], 'Bostancı', 'Büyükada');

    assert.equal(trip.lineName, 'Bostancı – Adalar Ring');
    assert.equal(trip.durationMinutes, 70);
    assert.deepEqual([trip.fromIndex, trip.toIndex], [0, 2]);
});

test('uğramadığı durakları çıkarır ve indeksleri buna göre verir', () => {
    const [trip] = search('sehirhatlari', 'kabatas-adalar', [
        { station: 'Kabataş', time: '06:45' },
        { station: 'Eminönü', time: null },
        { station: 'Kadıköy', time: '07:10' },
        { station: 'Büyükada', time: '08:30' },
    ], 'Kadıköy', 'Büyükada');

    assert.deepEqual(trip.stops.map((stop) => stop.station), ['Kabataş', 'Kadıköy', 'Büyükada']);
    assert.deepEqual([trip.fromIndex, trip.toIndex], [1, 2]);
});

test('gece yarısını geçen seferin süresini doğru hesaplar', () => {
    const [trip] = search('sehirhatlari', 'kabatas-adalar', [
        { station: 'Büyükada', time: '23:30' },
        { station: 'Bostancı', time: '00:05' },
    ], 'Büyükada', 'Bostancı');

    assert.equal(trip.durationMinutes, 35);
});

test('varış saati yayınlanmıyorsa süre vermez', () => {
    const [trip] = search('mavimarmara', 'bostanci-buyukada', [
        { station: 'Bostancı', time: '08:00' },
        { station: 'Büyükada' },
    ], 'Bostancı', 'Büyükada');

    assert.equal(trip.lineName, 'Bostancı – Adalar');
    assert.equal(trip.durationMinutes, undefined);
});
