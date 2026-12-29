import type { IstanbulMoment } from "./istanbulMoment";

// Official holidays on the same date every year (month-day).
const FIXED_HOLIDAYS = new Set(["1-1", "4-23", "5-1", "5-19", "7-15", "8-30", "10-29"]);

// Religious holidays move every year (year-month-day). Update them yearly from the Diyanet calendar.
// Half-day holiday eves aren't included.
const RELIGIOUS_HOLIDAYS = new Set([
  "2027-3-9", "2027-3-10", "2027-3-11", // Ramazan Bayramı
  "2027-5-16", "2027-5-17", "2027-5-18", "2027-5-19", // Kurban Bayramı
]);

export const isPublicHoliday = ({ year, month, day }: IstanbulMoment): boolean =>
  FIXED_HOLIDAYS.has(`${month}-${day}`) || RELIGIOUS_HOLIDAYS.has(`${year}-${month}-${day}`);
