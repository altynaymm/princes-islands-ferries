import { getIstanbulMoment } from "./istanbulMoment";
import { getRunDay } from "./runDay";
import { MINUTES_IN_DAY, toMinutes } from "./time";
import type { RunDay } from "./trip";

export type ServiceTime = {
  runDay: RunDay;
  minutes: number; // since the start of the service day; negative if the day hasn't started yet
};

// The service day starts at 04:00, not midnight: the 00:00 and 02:00 ferries
// are the previous day's last trips. There are no departures between 03:10 and 04:45.
const DAY_START = "04:00";

const MINUTE_MS = 60 * 1000;

export const toServiceMinutes = (time: string): number =>
  (toMinutes(time) - toMinutes(DAY_START) + MINUTES_IN_DAY) % MINUTES_IN_DAY;

// Returns now relative to the service day daysAhead days later.
export const getServiceTime = (date: Date, daysAhead = 0): ServiceTime => {
  const offset = daysAhead * MINUTES_IN_DAY;
  const shifted = new Date(date.getTime() + (offset - toMinutes(DAY_START)) * MINUTE_MS);
  const moment = getIstanbulMoment(shifted);

  return { runDay: getRunDay(moment), minutes: moment.minutes - offset };
};
