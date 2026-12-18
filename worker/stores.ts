import type { Env } from './env';

// Her deponun tek bir örneği vardır.
export const getTimetableStore = ({ TIMETABLE_STORE }: Env) =>
  TIMETABLE_STORE.get(TIMETABLE_STORE.idFromName('main'));

export const getReportStore = ({ REPORT_STORE }: Env) =>
  REPORT_STORE.get(REPORT_STORE.idFromName('main'));
