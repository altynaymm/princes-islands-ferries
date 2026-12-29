import { DurableObject } from 'cloudflare:workers';
import { pickNewest } from '../server/src/services/refresh/merge-timetable';
import { refreshTimetable, type RefreshReport } from '../server/src/services/refresh/refresh-timetable';
import { buildTimetable } from '../server/src/services/schedule/timetable';
import { findChangedRoutes } from '../server/src/services/refresh/timetable-changes';
import type { NormalizedSchedule } from '../server/src/types/normalize-schedule';
import { CLOUD_SOURCES } from '../server/src/services/carriers/schedule-sources';
import type { TimetableRoute } from '../server/src/types/timetable';
import type { Env } from './env';

export type IngestReport = {
  receivedAt: string;
  routes: string[];
  changed: string[];
};

// Bump this when a parser bug is fixed: times read with the old bug are dropped
// and it starts from the fixed timetable shipped with the app.
const TIMETABLE_KEY = 'timetable-2';

// Refreshes and stores the timetable. It's a Durable Object because on the free plan a plain Worker's
// 10 ms of CPU time isn't enough to read 11 pages; here there are 30 seconds.
export class TimetableStore extends DurableObject<Env> {
  private running: Promise<RefreshReport> | null = null;

  async getTimetable(): Promise<string | null> {
    return (await this.ctx.storage.get<string>(TIMETABLE_KEY)) ?? null;
  }

  async getReport(): Promise<RefreshReport | null> {
    return (await this.ctx.storage.get<RefreshReport>('report')) ?? null;
  }

  async getIngestReport(): Promise<IngestReport | null> {
    return (await this.ctx.storage.get<IngestReport>('ingest')) ?? null;
  }

  // Lines read by the computer in Turkey replace their old records.
  async ingest(schedules: NormalizedSchedule[]): Promise<IngestReport> {
    const receivedAt = new Date().toISOString();
    const fresh = buildTimetable(schedules.map((schedule) => ({ ...schedule, updatedAt: receivedAt })));
    const previous = await this.loadLatest();
    const routes = pickNewest(previous, fresh);
    const report = { receivedAt, routes: fresh.map(({ routeId }) => routeId), changed: findChangedRoutes(previous, routes) };
    await this.ctx.storage.put({ [TIMETABLE_KEY]: JSON.stringify(routes), ingest: report });
    return report;
  }

  async getStations(): Promise<string[]> {
    const routes = await this.loadLatest();
    const stops = routes.flatMap(({ trips }) => trips.flatMap((trip) => trip.stops));
    return [...new Set(stops.map(({ station }) => station))];
  }

  // If two requests arrive at once, the sites aren't read twice.
  refresh(): Promise<RefreshReport> {
    this.running ??= this.runRefresh().finally(() => {
      this.running = null;
    });
    return this.running;
  }

  private async runRefresh(): Promise<RefreshReport> {
    const { routes, report } = await refreshTimetable(CLOUD_SOURCES, await this.loadLatest());
    // Şehir Hatları lines aren't read here; they stay as the Raspberry Pi last sent them.
    // A newer timetable may arrive from the Pi while reading; don't overwrite it.
    const newest = pickNewest(routes, await this.loadLatest());
    await this.ctx.storage.put({ [TIMETABLE_KEY]: JSON.stringify(newest), report });
    return report;
  }

  // Whichever is newer: the last read timetable or the one shipped with the app.
  private async loadLatest(): Promise<TimetableRoute[]> {
    const stored = await this.getTimetable();
    const bundled = await this.env.ASSETS.fetch('https://assets.local/timetable.json');
    return pickNewest(
      stored ? JSON.parse(stored) : [],
      bundled.ok ? await bundled.json<TimetableRoute[]>() : [],
    );
  }
}
