import { readFileSync } from 'node:fs';
import path from 'node:path';

// Testler server klasöründen çalışır; fixture'lar derleme çıktısına kopyalanmaz.
export const readFixture = (name: string): string =>
    readFileSync(path.join(process.cwd(), 'src/tests/fixtures', name), 'utf-8');
