import { DurableObject } from 'cloudflare:workers';
import { pickNewest } from '../server/src/services/merge-timetable';
import { refreshTimetable, type RefreshReport } from '../server/src/services/refresh-timetable';
import { SCHEDULE_SOURCES } from '../server/src/services/schedule-sources';
import type { TimetableRoute } from '../server/src/types/timetable';
import type { Env } from './env';

// Okuyucudaki bir hata düzeltilince sayı artırılır: eski hatayla okunmuş saatler bırakılır,
// uygulamayla yayınlanan düzeltilmiş tarifeden başlanır.
const TIMETABLE_KEY = 'timetable-2';

// Tarifeyi yeniler ve saklar. Durable Object olmasının nedeni: ücretsiz planda sıradan bir Worker'ın
// 10 ms işlemci süresi 17 sayfayı okumaya yetmez, burada 30 saniye var.
export class TimetableStore extends DurableObject<Env> {
  private running: Promise<RefreshReport> | null = null;

  async getTimetable(): Promise<string | null> {
    return (await this.ctx.storage.get<string>(TIMETABLE_KEY)) ?? null;
  }

  async getReport(): Promise<RefreshReport | null> {
    return (await this.ctx.storage.get<RefreshReport>('report')) ?? null;
  }

  async getStations(): Promise<string[]> {
    const routes = await this.loadLatest();
    const stops = routes.flatMap(({ trips }) => trips.flatMap((trip) => trip.stops));
    return [...new Set(stops.map(({ station }) => station))];
  }

  // Aynı anda iki istek gelirse siteler iki kez okunmaz.
  refresh(): Promise<RefreshReport> {
    this.running ??= this.runRefresh().finally(() => {
      this.running = null;
    });
    return this.running;
  }

  private async runRefresh(): Promise<RefreshReport> {
    const { routes, report } = await refreshTimetable(SCHEDULE_SOURCES, await this.loadLatest());
    await this.ctx.storage.put({ [TIMETABLE_KEY]: JSON.stringify(routes), report });
    return report;
  }

  // Son okunan tarife ile uygulamayla yayınlanan tarifeden hangisi yeniyse.
  private async loadLatest(): Promise<TimetableRoute[]> {
    const stored = await this.getTimetable();
    const bundled = await this.env.ASSETS.fetch('https://assets.local/timetable.json');
    return pickNewest(
      stored ? JSON.parse(stored) : [],
      bundled.ok ? await bundled.json<TimetableRoute[]>() : [],
    );
  }
}
