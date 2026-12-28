import type { ReportStore } from './report-store';
import type { TimetableStore } from './timetable-store';

export type Env = {
  ASSETS: Fetcher;
  TIMETABLE_STORE: DurableObjectNamespace<TimetableStore>;
  REPORT_STORE: DurableObjectNamespace<ReportStore>;
  REPORT_LIMITER: RateLimit;
  // Türkiye'deki bilgisayarın tarife gönderirken kullandığı anahtar. `wrangler secret put INGEST_TOKEN` ile eklenir.
  INGEST_TOKEN?: string;
};
