import { parseIngest } from '../server/src/services/ingest/parse-ingest';
import type { Env } from './env';
import { respondWithJson } from './respond-with-json';
import { getTimetableStore } from './stores';

const MAX_BODY_BYTES = 512 * 1024;

const respondWithText = (status: number, text: string): Response => new Response(text, { status });

// Anahtarı karşılaştırırken süreden ipucu verilmesin.
const isAuthorized = (request: Request, token: string | undefined): boolean => {
  if (!token) return false;
  const encoder = new TextEncoder();
  const expected = encoder.encode(`Bearer ${token}`);
  const given = encoder.encode(request.headers.get('authorization') ?? '');
  return given.byteLength === expected.byteLength && crypto.subtle.timingSafeEqual(given, expected);
};

// Türkiye'deki bilgisayardan gelen Şehir Hatları tarifesi.
export const handleIngest = async (request: Request, env: Env): Promise<Response> => {
  if (request.method !== 'POST') return respondWithText(405, 'POST gerekli');
  if (!isAuthorized(request, env.INGEST_TOKEN)) return respondWithText(401, 'Yetkisiz');
  if (Number(request.headers.get('content-length') ?? Infinity) > MAX_BODY_BYTES) return respondWithText(413, 'Çok büyük');

  try {
    const schedules = parseIngest(await request.json());
    return respondWithJson(JSON.stringify(await getTimetableStore(env).ingest(schedules)));
  } catch (error) {
    return respondWithText(400, error instanceof Error ? error.message : 'Geçersiz veri');
  }
};
