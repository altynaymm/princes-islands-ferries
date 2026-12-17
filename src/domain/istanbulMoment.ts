export type IstanbulMoment = {
  year: number;
  month: number; // 1–12
  day: number;
  weekday: number; // 0 = pazar
  minutes: number; // gece yarısından bu yana
};

// Türkiye 2016'dan beri yıl boyunca UTC+3 kullanıyor.
const ISTANBUL_OFFSET_MS = 3 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

// Vapur saatleri İstanbul saatidir; kullanıcının telefonu başka bir saat diliminde olabilir.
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

export const getTomorrow = (date: Date): IstanbulMoment =>
  getIstanbulMoment(new Date(date.getTime() + DAY_MS));
