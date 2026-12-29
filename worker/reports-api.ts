import { parseReport } from '../server/src/services/monitoring/reports/parse-report';
import type { Env } from './env';
import { respondWithJson } from './respond-with-json';
import { getReportStore, getTimetableStore } from './stores';

const MAX_BODY_BYTES = 1024;

const respondWithStatus = (status: number): Response => new Response(null, { status });

const isTooLarge = (request: Request): boolean =>
  Number(request.headers.get('content-length') ?? Infinity) > MAX_BODY_BYTES;

const readBody = (request: Request): Promise<unknown> => request.json().catch(() => null);

const addReport = async (request: Request, env: Env): Promise<Response> => {
  if (isTooLarge(request)) return respondWithStatus(413);

  const sender = request.headers.get('cf-connecting-ip') ?? 'unknown';
  const { success: isAllowed } = await env.REPORT_LIMITER.limit({ key: sender });
  if (!isAllowed) return respondWithStatus(429);

  const report = parseReport(await readBody(request), await getTimetableStore(env).getStations());
  if (!report) return respondWithStatus(400);

  const isSaved = await getReportStore(env).add(report);
  return respondWithStatus(isSaved ? 201 : 429);
};

const listReports = async (request: Request, env: Env): Promise<Response> => {
  const after = Number(new URL(request.url).searchParams.get('after')) || 0;
  return respondWithJson(JSON.stringify(await getReportStore(env).listAfter(after)));
};

// POST: uygulamadan gelen bildirim. GET: bildirimleri GitHub'daki görev okur.
export const handleReports = (request: Request, env: Env): Promise<Response> =>
  request.method === 'POST' ? addReport(request, env) : listReports(request, env);
