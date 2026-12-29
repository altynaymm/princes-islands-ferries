import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseReport } from '../services/monitoring/reports/parse-report';
import { createReportIssue, readLastReportId } from '../services/monitoring/reports/report-issue';
import type { StoredReport } from '../types/report';

const STATIONS = ['Burgazada', 'Beşiktaş'];
const REPORT = { kind: 'wrong-time', from: 'Burgazada', to: 'Beşiktaş', departureTime: '09:05', actualTime: '09:15' };

const createStored = (id: number, changes: Partial<StoredReport> = {}): StoredReport => ({
    id,
    receivedAt: '2026-12-20T06:00:00.000Z',
    kind: 'wrong-time',
    from: 'Burgazada',
    to: 'Beşiktaş',
    departureTime: '09:05',
    actualTime: '09:15',
    ...changes,
});

test('geçerli bildirimi alır, tanımadığı alanları bırakır', () => {
    assert.deepEqual(parseReport({ ...REPORT, note: 'reklam' }, STATIONS), REPORT);
});

test('bilinmeyen tür, iskele ya da saat içeren bildirimi reddeder', () => {
    const invalid = [
        null,
        'metin',
        {},
        { ...REPORT, kind: 'spam' },
        { ...REPORT, from: 'http://reklam.example' },
        { ...REPORT, actualTime: '25:00' },
        { ...REPORT, departureTime: 905 },
    ];
    invalid.forEach((input) => assert.equal(parseReport(input, STATIONS), null));
});

test('tek yanlış başlıkta yazar, aynı yanlışı bildirenler birlikte sayılır', () => {
    const { title, body } = createReportIssue([createStored(3), createStored(4)]);

    assert.equal(title, 'Burgazada → Beşiktaş 09:05: iskelede 09:15 yazıyor (2 bildirim)');
    assert.equal(readLastReportId(body), 4);
});

test('farklı yanlışlar ayrı satırlarda durur', () => {
    const missing = { kind: 'missing-trip', departureTime: undefined, actualTime: '09:00' } as const;
    const { title, body } = createReportIssue([createStored(5), createStored(6, missing)]);

    assert.equal(title, '2 yeni tarife bildirimi');
    assert.match(body, /^- Burgazada → Beşiktaş: 09:00 seferi listede yok$/m);
});

test('daha önce kayıt açılmadıysa baştan başlar', () => {
    assert.equal(readLastReportId(null), 0);
});
