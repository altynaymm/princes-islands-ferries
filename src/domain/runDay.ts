import { isPublicHoliday } from "./holidays";
import type { IstanbulMoment } from "./istanbulMoment";
import type { RunDay } from "./trip";

const SUNDAY = 0;
const SATURDAY = 6;

export const getRunDay = (moment: IstanbulMoment): RunDay => {
  if (moment.weekday === SUNDAY || isPublicHoliday(moment)) return "holiday";
  return moment.weekday === SATURDAY ? "saturday" : "weekday";
};
