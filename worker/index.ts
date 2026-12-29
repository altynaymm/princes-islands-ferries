import type { Env } from './env';
import { handleIngest } from './ingest-api';
import { handleReports } from './reports-api';
import { respondWithJson } from './respond-with-json';
import { getTimetableStore } from './stores';

export { ReportStore } from './report-store';
export { TimetableStore } from './timetable-store';

const getTimetable = async (request: Request, env: Env, ctx: ExecutionContext): Promise<Response> => {
  const store = getTimetableStore(env);
  const timetable = await store.getTimetable();
  if (timetable) return respondWithJson(timetable);

  // First request after the first deploy: serves the timetable shipped with the app and refreshes without waiting for the cron.
  ctx.waitUntil(store.refresh());
  return env.ASSETS.fetch(request);
};

// Result of the last refresh: which lines changed, which sites couldn't be read; ingest: the last push from Turkey.
const getStatus = async (env: Env): Promise<Response> => {
  const store = getTimetableStore(env);
  const [report, ingest] = await Promise.all([store.getReport(), store.getIngestReport()]);
  return respondWithJson(JSON.stringify({ ...(report ?? { status: 'Not refreshed yet.' }), ingest }, null, 2));
};

export default {
  async fetch(request, env, ctx) {
    const { pathname } = new URL(request.url);
    if (pathname === '/timetable.json') return getTimetable(request, env, ctx);
    if (pathname === '/status.json') return getStatus(env);
    if (pathname === '/reports.json') return handleReports(request, env);
    if (pathname === '/ingest/sehirhatlari') return handleIngest(request, env);
    return env.ASSETS.fetch(request);
  },

  async scheduled(_controller, env) {
    const { updatedCount, changed, failed } = await getTimetableStore(env).refresh();
    console.log(`${updatedCount} lines read, changed: ${changed.join(', ') || 'none'}`);
    failed.forEach(({ id, error }) => console.error(`Could not read: ${id} (${error})`));
  },
} satisfies ExportedHandler<Env>;
