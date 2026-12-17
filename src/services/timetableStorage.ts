import type { TimetableRoute } from "@/domain/timetable";

// Tarifenin biçimi değişirse sürümü artır: eski kayıt okunmaz, yenisi iner.
const STORAGE_KEY = "timetable-v1";

// Gizli sekmede ya da alan dolduğunda depolama hata verebilir; uygulama kayıtsız da çalışır.
export const loadTimetable = (): TimetableRoute[] | null => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
};

export const saveTimetable = (routes: TimetableRoute[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(routes));
  } catch {
    // Kaydedilemezse bir sonraki açılışta yeniden indirilir.
  }
};
