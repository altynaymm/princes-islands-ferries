import type { TimetableStore } from './timetable-store';

export type Env = {
  ASSETS: Fetcher;
  TIMETABLE_STORE: DurableObjectNamespace<TimetableStore>;
};
