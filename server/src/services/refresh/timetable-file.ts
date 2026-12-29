import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import type { TimetableRoute } from '../../types/timetable';

// Kept in git and deployed with the app. Commands run from the server folder.
const TIMETABLE_FILE = path.resolve(process.cwd(), '../public/timetable.json');

export const readTimetable = (): TimetableRoute[] =>
    existsSync(TIMETABLE_FILE) ? JSON.parse(readFileSync(TIMETABLE_FILE, 'utf-8')) : [];

// Written line by line so the git diff shows which time changed.
export const writeTimetable = (routes: TimetableRoute[]): void =>
    writeFileSync(TIMETABLE_FILE, `${JSON.stringify(routes, null, 1)}\n`);
