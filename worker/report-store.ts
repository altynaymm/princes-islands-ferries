import { DurableObject } from 'cloudflare:workers';
import type { Report, StoredReport } from '../server/src/types/report';
import type { Env } from './env';

const DAY_MS = 24 * 60 * 60 * 1000;
const MAX_PER_DAY = 100;
const MAX_STORED = 500;

type ReportRow = {
  id: number;
  received_at: string;
  report: string;
};

// Stores passenger reports. The sender's address or any other data isn't saved.
export class ReportStore extends DurableObject<Env> {
  private readonly sql = this.ctx.storage.sql;

  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
    this.sql.exec(
      'CREATE TABLE IF NOT EXISTS reports (id INTEGER PRIMARY KEY AUTOINCREMENT, received_at TEXT NOT NULL, report TEXT NOT NULL)',
    );
  }

  // Doesn't save and returns false once the daily limit is reached.
  add(report: Report): boolean {
    const now = new Date();
    if (this.countSince(new Date(now.getTime() - DAY_MS)) >= MAX_PER_DAY) return false;

    this.sql.exec(
      'INSERT INTO reports (received_at, report) VALUES (?, ?)',
      now.toISOString(),
      JSON.stringify(report),
    );
    this.sql.exec('DELETE FROM reports WHERE id <= (SELECT MAX(id) FROM reports) - ?', MAX_STORED);
    return true;
  }

  listAfter(id: number): StoredReport[] {
    return this.sql
      .exec<ReportRow>('SELECT * FROM reports WHERE id > ? ORDER BY id', id)
      .toArray()
      .map((row) => ({ ...JSON.parse(row.report), id: row.id, receivedAt: row.received_at }));
  }

  private countSince(date: Date): number {
    return this.sql
      .exec<{ count: number }>(
        'SELECT COUNT(*) AS count FROM reports WHERE received_at > ?',
        date.toISOString(),
      )
      .one().count;
  }
}
