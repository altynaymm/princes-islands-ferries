import { test } from 'node:test';
import assert from 'node:assert/strict';
import parseMaviMarmaraPage from '../services/mavi-marmara/parsers/parse-schedule';
import { normalizeMaviMarmara } from '../services/mavi-marmara/services/normalize';
import parseSehirHatlariPage from '../services/sehir-hatlari/parsers/parse-schedule';
import { normalizeSehirHatlari } from '../services/sehir-hatlari/services/normalize';
import { findTrips } from '../services/trip-search';
import { assertValidSchedule } from '../services/validate-schedule';
import { readFixture } from './read-fixture';

// Fixture'lar 17 Aralık 2026'da taşıyıcıların sitelerinden alındı.
const loadMavi = (routeId: string) =>
    normalizeMaviMarmara({ routeId, parsed: parseMaviMarmaraPage(readFixture(`mavi-marmara-${routeId}.html`)) });
const loadSehir = (routeId: string) =>
    normalizeSehirHatlari({ routeId, parsed: parseSehirHatlariPage(readFixture(`sehir-hatlari-${routeId}.html`)) });

test('Mavi Marmara: yeni siteyi okur', () => {
    const schedule = loadMavi('bostanci-buyukada');
    const trips = findTrips([schedule], 'Bostancı', 'Büyükada');

    assertValidSchedule(schedule);
    assert.equal(trips.length, 16);
    assert.deepEqual(trips.slice(0, 2).map((trip) => [trip.fromStop.time, trip.runDays.length]), [['07:10', 2], ['08:05', 3]]);
});

test('Mavi Marmara: "DİREKT BOSTANCI" doğrudan sefer demektir', () => {
    const trips = findTrips([loadMavi('buyukada-bostanci')], 'Büyükada', 'Bostancı');
    const direct = trips.find((trip) => trip.fromStop.time === '08:00');

    assert.equal(trips.length, 16);
    assert.deepEqual(direct?.trip.stops.map((stop) => stop.station), ['Büyükada', 'Bostancı']);
});

test('Mavi Marmara: bilinmeyen işareti tahmin etmez', () => {
    const html = readFixture('mavi-marmara-bostanci-buyukada.html').replace('>*</sup>', '>**</sup>');
    assert.throws(() => parseMaviMarmaraPage(html), /Unknown mark/);
});

test('Şehir Hatları: Maltepe seferinin yeni saatini okur', () => {
    const schedule = loadSehir('maltepe-adalar');
    const times = findTrips([schedule], 'Maltepe', 'Büyükada').map((trip) => trip.fromStop.time);

    assertValidSchedule(schedule);
    assert.ok(times.includes('08:10') && !times.includes('08:20'));
});

test('Şehir Hatları: Sedef Adası seferlerinin yönü doğru', () => {
    const schedule = loadSehir('buyukada-sedef');
    const find = (from: string, to: string) => findTrips([schedule], from, to).map((trip) => trip.fromStop.time);

    assert.deepEqual(find('Büyükada', 'Sedef Adası'), ['19:45']);
    assert.deepEqual(find('Sedef Adası', 'Büyükada'), ['07:35', '07:55']);
});
