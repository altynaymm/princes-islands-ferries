import { readFileSync } from 'node:fs';
import path from 'node:path';

// Tests run from the server folder; fixtures aren't copied into the build output.
export const readFixture = (name: string): string =>
    readFileSync(path.join(process.cwd(), 'src/tests/fixtures', name), 'utf-8');
