import type { ReportStore } from './report-store';
import type { TimetableStore } from './timetable-store';

export type Env = {
  ASSETS: Fetcher;
  TIMETABLE_STORE: DurableObjectNamespace<TimetableStore>;
  REPORT_STORE: DurableObjectNamespace<ReportStore>;
  REPORT_LIMITER: RateLimit;
};
