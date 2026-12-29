import type { ReportStore } from './report-store';
import type { TimetableStore } from './timetable-store';

export type Env = {
  ASSETS: Fetcher;
  TIMETABLE_STORE: DurableObjectNamespace<TimetableStore>;
  REPORT_STORE: DurableObjectNamespace<ReportStore>;
  REPORT_LIMITER: RateLimit;
  // Key the computer in Turkey uses when sending the timetable. Added with `wrangler secret put INGEST_TOKEN`.
  INGEST_TOKEN?: string;
};
