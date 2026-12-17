export type Region = "islands" | "asia" | "europe" | "other";

export type StationGroup = {
  region: Region;
  stations: string[];
};

const REGION_ORDER: readonly Region[] = ["islands", "asia", "europe", "other"];

const REGIONS: Record<string, Region> = {
  Büyükada: "islands",
  Heybeliada: "islands",
  Burgazada: "islands",
  Kınalıada: "islands",
  "Sedef Adası": "islands",
  Bostancı: "asia",
  Kadıköy: "asia",
  Kartal: "asia",
  Maltepe: "asia",
  Pendik: "asia",
  Tuzla: "asia",
  Beşiktaş: "europe",
  Eminönü: "europe",
  Kabataş: "europe",
};

// Tarifeye yeni bir iskele eklenirse kaybolmaz, "other" grubunda görünür.
const getRegion = (station: string): Region => REGIONS[station] ?? "other";

// "kadikoy" yazan da "Kadıköy"ü bulsun: harflerin işaretleri atılır, ı ile i aynı sayılır.
const normalize = (text: string): string =>
  text
    .trim()
    .toLocaleLowerCase("tr")
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/ı/g, "i");

export const searchStations = (stations: string[], query: string): string[] =>
  stations.filter((station) => normalize(station).includes(normalize(query)));

export const groupStations = (stations: string[]): StationGroup[] =>
  REGION_ORDER.map((region) => ({
    region,
    stations: stations
      .filter((station) => getRegion(station) === region)
      .sort((a, b) => a.localeCompare(b, "tr")),
  })).filter((group) => group.stations.length > 0);
