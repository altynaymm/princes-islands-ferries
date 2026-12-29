export type IstanbulMoment = {
  year: number;
  month: number; // 1–12
  day: number;
  weekday: number; // 0 = pazar
  minutes: number; // since midnight
};

// Turkey has used UTC+3 all year since 2016.
const ISTANBUL_OFFSET_MS = 3 * 60 * 60 * 1000;

// Ferry times are Istanbul time; the user's phone may be in another time zone.
export const getIstanbulMoment = (date: Date): IstanbulMoment => {
  const local = new Date(date.getTime() + ISTANBUL_OFFSET_MS);

  return {
    year: local.getUTCFullYear(),
    month: local.getUTCMonth() + 1,
    day: local.getUTCDate(),
    weekday: local.getUTCDay(),
    minutes: local.getUTCHours() * 60 + local.getUTCMinutes(),
  };
};
