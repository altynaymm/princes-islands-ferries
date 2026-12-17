import type { Trip } from "./trip";

// Testlerde yalnızca önemli alanları yazmak için.
export const createTrip = (overrides: Partial<Trip> = {}): Trip => ({
  id: overrides.departureTime ?? "trip",
  provider: "sehirhatlari",
  lineName: "Bostancı – Adalar Ring",
  runDays: ["weekday", "saturday", "holiday"],
  departureTime: "12:00",
  isArrivalEstimated: false,
  stops: [{ station: "Bostancı" }, { station: "Büyükada" }],
  fromIndex: 0,
  toIndex: 1,
  ...overrides,
});
