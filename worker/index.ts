import type { Env } from './env';

export { TimetableStore } from './timetable-store';

const getStore = (env: Env) => env.TIMETABLE_STORE.get(env.TIMETABLE_STORE.idFromName('main'));

const respondWithJson = (body: string): Response =>
  new Response(body, {
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-cache' },
  });

const getTimetable = async (request: Request, env: Env, ctx: ExecutionContext): Promise<Response> => {
  const store = getStore(env);
  const timetable = await store.getTimetable();
  if (timetable) return respondWithJson(timetable);

  // İlk yayından sonraki ilk istek: uygulamayla gelen tarifeyi verir, zamanlanmış görevi beklemeden yeniler.
  ctx.waitUntil(store.refresh());
  return env.ASSETS.fetch(request);
};

// Son yenilemenin sonucu: hangi hatlar değişti, hangi siteler okunamadı.
const getStatus = async (env: Env): Promise<Response> => {
  const report = await getStore(env).getReport();
  return respondWithJson(JSON.stringify(report ?? { status: 'Henüz yenilenmedi.' }, null, 2));
};

export default {
  async fetch(request, env, ctx) {
    const { pathname } = new URL(request.url);
    if (pathname === '/timetable.json') return getTimetable(request, env, ctx);
    if (pathname === '/status.json') return getStatus(env);
    return env.ASSETS.fetch(request);
  },

  async scheduled(_controller, env) {
    const { updatedCount, changed, failed } = await getStore(env).refresh();
    console.log(`${updatedCount} hat okundu, değişen: ${changed.join(', ') || 'yok'}`);
    failed.forEach(({ id, error }) => console.error(`Okunamadı: ${id} (${error})`));
  },
} satisfies ExportedHandler<Env>;
