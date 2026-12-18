import { getIstanbulMoment } from "./istanbulMoment";
import { getRunDay } from "./runDay";
import { MINUTES_IN_DAY, toMinutes } from "./time";
import type { RunDay } from "./trip";

export type ServiceTime = {
  runDay: RunDay;
  minutes: number; // tarife gününün başından bu yana; gün henüz başlamadıysa eksi
};

// Tarife günü gece yarısı değil, 04:00'te başlar: 00:00 ve 02:00 vapurları
// bir önceki günün son seferleridir. 03:10 ile 04:45 arasında hiç kalkış yok.
const DAY_START = "04:00";

const MINUTE_MS = 60 * 1000;

export const toServiceMinutes = (time: string): number =>
  (toMinutes(time) - toMinutes(DAY_START) + MINUTES_IN_DAY) % MINUTES_IN_DAY;

// Şu anı, daysAhead gün sonraki tarife gününe göre verir.
export const getServiceTime = (date: Date, daysAhead = 0): ServiceTime => {
  const offset = daysAhead * MINUTES_IN_DAY;
  const shifted = new Date(date.getTime() + (offset - toMinutes(DAY_START)) * MINUTE_MS);
  const moment = getIstanbulMoment(shifted);

  return { runDay: getRunDay(moment), minutes: moment.minutes - offset };
};
