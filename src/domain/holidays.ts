import type { IstanbulMoment } from "./istanbulMoment";

// Her yıl aynı güne gelen resmi tatiller (ay-gün).
const FIXED_HOLIDAYS = new Set(["1-1", "4-23", "5-1", "5-19", "7-15", "8-30", "10-29"]);

// Dini bayramlar her yıl değişir (yıl-ay-gün). Her yıl Diyanet takvimine göre güncellenmeli.
// Yarım gün olan arifeler eklenmedi.
const RELIGIOUS_HOLIDAYS = new Set([
  "2027-3-9", "2027-3-10", "2027-3-11", // Ramazan Bayramı
  "2027-5-16", "2027-5-17", "2027-5-18", "2027-5-19", // Kurban Bayramı
]);

export const isPublicHoliday = ({ year, month, day }: IstanbulMoment): boolean =>
  FIXED_HOLIDAYS.has(`${month}-${day}`) || RELIGIOUS_HOLIDAYS.has(`${year}-${month}-${day}`);
