import { test } from 'node:test';
import assert from 'node:assert/strict';
import parseMaviMarmaraPage from '../services/carriers/mavi-marmara/parse-page';
import { normalizeMaviMarmara } from '../services/carriers/mavi-marmara/normalize';
import parseSehirHatlariPage from '../services/carriers/sehir-hatlari/parsers/parse-page';
import { normalizeSehirHatlari } from '../services/carriers/sehir-hatlari/normalize';
import { buildTimetable } from '../services/schedule/timetable';
import { assertValidSchedule } from '../services/schedule/validate-schedule';
import type { NormalizedSchedule } from '../types/normalize-schedule';
import { readFixture } from './read-fixture';

// Fixtures were saved from the carriers' sites on 17 December 2026.
const loadTrips = (schedule: NormalizedSchedule) => {
    assertValidSchedule(schedule);
    return buildTimetable([{ ...schedule, updatedAt: '2026-12-17T15:00:00.000Z' }])[0].trips;
};
const loadMavi = (routeId: string) =>
    loadTrips(normalizeMaviMarmara({ routeId, parsed: parseMaviMarmaraPage(readFixture(`mavi-marmara-${routeId}.html`)) }));
const loadSehir = (routeId: string) =>
    loadTrips(normalizeSehirHatlari({ routeId, parsed: parseSehirHatlariPage(readFixture(`sehir-hatlari-${routeId}.html`)) }));

test('Mavi Marmara: tanımadığı iskelede hattı hatalı sayar', () => {
    const parsed = { from: 'Bostancı', trips: [{ time: '10:00', isSpecial: false, route: 'SEDEF' }] };
    assert.throws(() => normalizeMaviMarmara({ routeId: 'x', parsed }), /Unknown pier: "SEDEF"/);
});

test('Mavi Marmara: yeni siteyi okur', () => {
    const trips = loadMavi('bostanci-buyukada');

    assert.equal(trips.length, 16);
    assert.deepEqual(trips.slice(0, 2).map(({ stops, runDays }) => [stops[0].time, runDays.length]), [['07:10', 2], ['08:05', 3]]);
});

test('Mavi Marmara: "DİREKT BOSTANCI" doğrudan sefer demektir', () => {
    const direct = loadMavi('buyukada-bostanci').find(({ stops }) => stops[0].time === '08:00');
    assert.deepEqual(direct?.stops.map((stop) => stop.station), ['Büyükada', 'Bostancı']);
});

test('Mavi Marmara: bilinmeyen işareti tahmin etmez', () => {
    const html = readFixture('mavi-marmara-bostanci-buyukada.html').replace('>*</sup>', '>**</sup>');
    assert.throws(() => parseMaviMarmaraPage(html), /Unknown mark/);
});

test('Şehir Hatları: Maltepe seferinin yeni saatini okur, yıldızı gün bilgisine çevirir', () => {
    const trip = loadSehir('maltepe-adalar').find(({ stops }) => stops[0].time === '08:10');

    assert.deepEqual(trip?.stops.map((stop) => stop.time), ['08:10', '08:30', '08:45']);
    assert.deepEqual(trip?.runDays, ['weekday', 'saturday']);
});

test('Şehir Hatları: Sedef Adası seferlerinin yönü doğru', () => {
    const evening = loadSehir('buyukada-sedef').filter(({ stops }) => stops[0].time === '19:45');
    assert.deepEqual(evening.map(({ stops }) => stops[0].station), ['Büyükada', 'Büyükada']);
});

test('Şehir Hatları: <span> olmadan yazılmış saatleri atlamaz', () => {
    const trip = loadSehir('adalar-besiktas').find(({ stops }) => stops[0].time === '08:35');

    assert.deepEqual(trip?.runDays, ['holiday']);
    assert.deepEqual(
        trip?.stops.map(({ station, time }) => `${station} ${time}`),
        ['Büyükada 08:35', 'Heybeliada 08:50', 'Burgazada 09:05', 'Kınalıada 09:20', 'Kadıköy 09:55', 'Beşiktaş 10:25'],
    );
});

test('Şehir Hatları: <span> olmadan yazılmış gün başlığını okur', () => {
    const fromBesiktas = loadSehir('adalar-besiktas').filter(({ stops }) => stops[0].station === 'Beşiktaş');

    assert.deepEqual(
        fromBesiktas.filter(({ runDays }) => runDays.includes('holiday')).map(({ stops }) => stops[0].time),
        ['08:10', '13:00', '15:15', '18:15'],
    );
});
