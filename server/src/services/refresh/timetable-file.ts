import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import type { TimetableRoute } from '../../types/timetable';

// Git'te durur ve uygulamayla birlikte yayınlanır. Komutlar server klasöründen çalışır.
const TIMETABLE_FILE = path.resolve(process.cwd(), '../public/timetable.json');

export const readTimetable = (): TimetableRoute[] =>
    existsSync(TIMETABLE_FILE) ? JSON.parse(readFileSync(TIMETABLE_FILE, 'utf-8')) : [];

// Satır satır yazılır ki git farkında hangi saatin değiştiği görülsün.
export const writeTimetable = (routes: TimetableRoute[]): void =>
    writeFileSync(TIMETABLE_FILE, `${JSON.stringify(routes, null, 1)}\n`);
