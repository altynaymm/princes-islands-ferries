import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parsePrensTurLines } from '../services/carriers/prens-tur/parse-lines';
import { findImageUrl } from '../services/carriers/prens-tur/source';
import { TRANSCRIPTS } from '../services/carriers/prens-tur/transcripts';

test('2026-2027 kış tarifesi eksiksiz', () => {
    const trips = parsePrensTurLines(TRANSCRIPTS[0]).map(({ days }) => days[0].trips);

    assert.deepEqual(trips.map((list) => list.length), [19, 19]);
    assert.deepEqual(trips.map((list) => list.filter((trip) => trip.isSpecial).length), [3, 3]);
    assert.deepEqual(trips[0][0].stops.map((stop) => stop.time), ['06:20', '06:45', '06:55']);
});

test('eksik yazılmış satırı kabul etmez', () => {
    assert.throws(() => parsePrensTurLines({ fromKartal: ['07:15 07:40'], fromIslands: [] }), /unexpected row/);
});

test('tarife görselinin adresini sayfadan bulur', () => {
    const html = '<div class="content"><p><img src="2026-2027-kis-tarifesi.jpeg" /></p></div>';
    assert.equal(findImageUrl(html), 'https://www.prenstur.net/2026-2027-kis-tarifesi.jpeg');
});
