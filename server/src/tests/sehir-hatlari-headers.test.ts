import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as cheerio from 'cheerio';
import buildTrips from '../services/carriers/sehir-hatlari/parsers/build-trips';
import extractDays from '../services/carriers/sehir-hatlari/parsers/extract-days';
import extractScheduleRows from '../services/carriers/sehir-hatlari/parsers/extract-schedule-rows';
import extractStationNames from '../services/carriers/sehir-hatlari/parsers/extract-station-names';
import { normalizeSehirHatlari } from '../services/carriers/sehir-hatlari/services/normalize';

test('farklı biçimde yazılmış iskele başlıklarını da okur', () => {
    const $ = cheerio.load(`<table><tbody><tr class="table-head-text">
        <th><span><strong>Sedef Adası</strong></span></th><th>B&uuml;y&uuml;kada</th>
    </tr></tbody></table>`);

    assert.deepEqual(extractStationNames($, $('tbody')), ['Sedef Adası', 'Büyükada']);
});

test('saat sayısı iskele sayısını tutmuyorsa sefer oluşturmaz', () => {
    assert.throws(() => buildTrips([['19:45', '20:00']], ['Sedef Adası']), /Expected 1 times, found 2/);
    assert.throws(() => buildTrips([['19:45']], ['Sedef Adası', 'Büyükada']), /Expected 2 times, found 1/);
});

test('gün başlığını okuyamazsa seferleri her güne yazmaz', () => {
    const $ = cheerio.load('<table><tbody><tr><td class="table-head"></td></tr></tbody></table>');
    assert.throws(() => extractDays($('tbody')), /Unknown days/);
});

test('sefer satırını sınıfına ve etiketine bakmadan okur', () => {
    const $ = cheerio.load(`<table><tbody>
        <tr><td><strong>Kalkış</strong></td><td>Varış</td></tr>
        <tr class="default-color"><td><span>-</span></td><td>16:10</td></tr>
        <tr><td><span>17:25</span></td><td>17:40</td></tr>
    </tbody></table>`);

    assert.deepEqual(extractScheduleRows($, $('tbody')), [[null, '16:10'], ['17:25', '17:40']]);
});

test('yıldızı saatten ayırıp seferi işaretler', () => {
    const [day] = normalizeSehirHatlari({
        routeId: 'maltepe-adalar',
        parsed: [{ label: 'Hafta içi', trips: [{ stops: [{ station: 'Maltepe', time: '06:45 *' }, { station: 'Büyükada', time: null }] }] }],
    }).days;

    assert.deepEqual(day.trips, [{ isSpecial: true, stops: [{ station: 'Maltepe', time: '06:45' }, { station: 'Büyükada', time: null }] }]);
});
