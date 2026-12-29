import { test } from 'node:test';
import assert from 'node:assert/strict';
import { compareIssues } from '../services/monitoring/stale/compare-issues';
import { createStaleIssues } from '../services/monitoring/stale/stale-issue';
import type { TimetableRoute } from '../types/timetable';

const createRoute = (provider: TimetableRoute['provider'], lineName: string): TimetableRoute => ({
    provider,
    routeId: lineName,
    lineName,
    updatedAt: '2026-12-17T17:49:00.000Z',
    trips: [],
});

const createIssue = (number: number, title: string) => ({ number, title, body: null });

test('aynı taşıyıcının hatlarını tek kayıtta toplar', () => {
    const issues = createStaleIssues(
        [createRoute('sehirhatlari', 'Kabataş – Adalar'), createRoute('sehirhatlari', 'Maltepe – Adalar'), createRoute('mavimarmara', 'Bostancı – Adalar')],
        [
            { id: 'sehirhatlari-1', error: 'HTTP 403' },
            { id: 'sehirhatlari-2', error: 'HTTP 403' },
            { id: 'mavimarmara-1', error: 'HTTP 500' },
        ],
    );

    assert.deepEqual(issues.map(({ title }) => title), [
        'Şehir Hatları tarifesi yenilenemiyor',
        'Mavi Marmara tarifesi yenilenemiyor',
    ]);
    assert.match(issues[0].body, /- Maltepe – Adalar, son okuma 17 Aralık 2026 20:49/);
    assert.equal(issues[0].body.match(/HTTP 403/g)?.length, 1);
    assert.doesNotMatch(issues[0].body, /HTTP 500/);
});

test('açık kaydı tekrarlamaz, düzeleni kapatır, yeni sorunu açar', () => {
    const { toOpen, toClose } = compareIssues(
        [createIssue(1, 'süren sorun'), createIssue(2, 'düzelen sorun')],
        [{ title: 'süren sorun', body: '' }, { title: 'yeni sorun', body: '' }],
    );

    assert.deepEqual(toOpen.map(({ title }) => title), ['yeni sorun']);
    assert.deepEqual(toClose.map(({ number }) => number), [2]);
});
