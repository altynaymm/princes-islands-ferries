import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as cheerio from 'cheerio';
import { getStations } from '../services/get-stations';
import buildTrips from '../services/sehir-hatlari/parsers/buildTrips';
import extractStationNames from '../services/sehir-hatlari/parsers/extract-station-names';
import type { NormalizedSchedule } from '../types/normalize-schedule';

test('farklı biçimde yazılmış iskele başlıklarını da okur', () => {
    const $ = cheerio.load(`<table><tbody><tr class="table-head-text">
        <th><span><strong>Sedef Adası</strong></span></th><th>B&uuml;y&uuml;kada</th>
    </tr></tbody></table>`);

    assert.deepEqual(extractStationNames($, $('tbody')), ['Sedef Adası', 'Büyükada']);
});

test('iskele adı eksikse sefer oluşturmaz', () => {
    assert.throws(() => buildTrips([['19:45', '20:00']], ['Sedef Adası']), /missing/);
});

test('adı boş iskeleleri listeye koymaz', () => {
    const stops = [{ station: 'Bostancı' }, { station: null as unknown as string }];
    const schedule: NormalizedSchedule = {
        provider: 'sehirhatlari',
        routeId: 'test',
        days: [{ type: 'everyday', label: 'Her gün', trips: [{ stops }] }],
    };

    assert.deepEqual(getStations([schedule]), ['Bostancı']);
});
