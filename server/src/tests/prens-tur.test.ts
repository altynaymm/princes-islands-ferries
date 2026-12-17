import { test } from 'node:test';
import assert from 'node:assert/strict';
import { assertCompleteTrips, parsePrensTurLines } from '../services/prens-tur/parse-lines';
import { TRANSCRIPTS } from '../services/prens-tur/transcripts';

const LINES = [
    "KARTAL'dan Kalkış", 'KARTAL BÜYÜKADA HEYBELİADA', '*06:20 06:45 06:55', '07:15 07:40 07:50',
    "ADALAR'dan Kalkış", '07:40', 'HEYBELİADA BÜYÜKADA KARTAL', '07:00 07:15', '08:00 08:15 08:40',
    '09:45 10:00', '10:25', '10:50', '10:10 10:25', '22:00 22:15',
    '*Yıldızlı seferler hafta sonları ve tatil günleri yapılmaz', 'Tel: 0216 473 11 15',
];
const times = (index: number) =>
    parsePrensTurLines(LINES)[index].days[0].trips.map((t) => t.stops.map((s) => s.time ?? '?').join(' '));

test('убирает звёздочку из времени и отмечает рейс', () => {
    const [kartal] = parsePrensTurLines(LINES);
    assert.deepEqual(times(0), ['06:20 06:45 06:55', '07:15 07:40 07:50']);
    assert.deepEqual(kartal.days[0].trips.map((t) => t.isSpecial), [true, false]);
});

test('склеивает строки, разорванные OCR', () => {
    assert.deepEqual(times(1), ['07:00 07:15 07:40', '08:00 08:15 08:40', '09:45 10:00 10:25', '10:10 10:25 10:50', '22:00 22:15 ?']);
});

test('падает с понятной ошибкой, если заголовки не распознаны', () => {
    assert.throws(() => parsePrensTurLines(['07:00 07:15']), /headers not found/);
});

test('2026-2027 kış tarifesi eksiksiz', () => {
    const schedules = parsePrensTurLines(TRANSCRIPTS[0].lines);
    const trips = schedules.map(({ days }) => days[0].trips);

    assertCompleteTrips(schedules);
    assert.deepEqual(trips.map((list) => list.length), [19, 19]);
    assert.deepEqual(trips.map((list) => list.filter((trip) => trip.isSpecial).length), [3, 3]);
});

test('eksik saatli OCR sonucunu kabul etmez', () => {
    assert.throws(() => assertCompleteTrips(parsePrensTurLines(LINES)), /missing times/);
});
