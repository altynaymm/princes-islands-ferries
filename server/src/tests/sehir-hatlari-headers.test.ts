import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as cheerio from 'cheerio';
import buildTrips from '../services/sehir-hatlari/parsers/buildTrips';
import extractStationNames from '../services/sehir-hatlari/parsers/extract-station-names';

test('farklı biçimde yazılmış iskele başlıklarını da okur', () => {
    const $ = cheerio.load(`<table><tbody><tr class="table-head-text">
        <th><span><strong>Sedef Adası</strong></span></th><th>B&uuml;y&uuml;kada</th>
    </tr></tbody></table>`);

    assert.deepEqual(extractStationNames($, $('tbody')), ['Sedef Adası', 'Büyükada']);
});

test('iskele adı eksikse sefer oluşturmaz', () => {
    assert.throws(() => buildTrips([['19:45', '20:00']], ['Sedef Adası']), /missing/);
});
