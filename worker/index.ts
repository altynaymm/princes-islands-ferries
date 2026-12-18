import type { Env } from './env';
import { handleReports } from './reports-api';
import { respondWithJson } from './respond-with-json';
import { getTimetableStore } from './stores';

export { ReportStore } from './report-store';
export { TimetableStore } from './timetable-store';

const getTimetable = async (request: Request, env: Env, ctx: ExecutionContext): Promise<Response> => {
  const store = getTimetableStore(env);
  const timetable = await store.getTimetable();
  if (timetable) return respondWithJson(timetable);

  // İlk yayından sonraki ilk istek: uygulamayla gelen tarifeyi verir, zamanlanmış görevi beklemeden yeniler.
  ctx.waitUntil(store.refresh());
  return env.ASSETS.fetch(request);
};

// Son yenilemenin sonucu: hangi hatlar değişti, hangi siteler okunamadı.
const getStatus = async (env: Env): Promise<Response> => {
  const report = await getTimetableStore(env).getReport();
  return respondWithJson(JSON.stringify(report ?? { status: 'Henüz yenilenmedi.' }, null, 2));
};

export default {
  async fetch(request, env, ctx) {
    const { pathname } = new URL(request.url);
    if (pathname === '/timetable.json') return getTimetable(request, env, ctx);
    if (pathname === '/status.json') return getStatus(env);
    if (pathname === '/reports.json') return handleReports(request, env);
    return env.ASSETS.fetch(request);
  },

  async scheduled(_controller, env) {
    const { updatedCount, changed, failed } = await getTimetableStore(env).refresh();
    console.log(`${updatedCount} hat okundu, değişen: ${changed.join(', ') || 'yok'}`);
    failed.forEach(({ id, error }) => console.error(`Okunamadı: ${id} (${error})`));
  },
} satisfies ExportedHandler<Env>;
