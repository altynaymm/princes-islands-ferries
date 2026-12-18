import { describe, expect, it } from "vitest";
import type { TimetableRoute, TimetableTrip } from "./timetable";
import { getStations } from "./timetable";
import { searchTrips } from "./tripSearch";

const createRoute = (trips: TimetableTrip[], overrides: Partial<TimetableRoute> = {}): TimetableRoute => ({
  provider: "sehirhatlari",
  routeId: "ring",
  lineName: "Bostancı – Adalar Ring",
  updatedAt: "2026-12-17T10:00:00.000Z",
  trips,
  ...overrides,
});
const createTrip = (stops: string, runDays: TimetableTrip["runDays"] = ["weekday"]): TimetableTrip => ({
  runDays,
  stops: stops.split(", ").map((stop) => {
    const [station, time] = stop.split(" ");
    return time ? { station, time } : { station };
  }),
});

const TO_BOSTANCI = { from: "Büyükada", to: "Bostancı" };
const TO_BUYUKADA = { from: "Bostancı", to: "Büyükada" };

describe("searchTrips", () => {
  it("ring hattında dönüş seferini bulur", () => {
    const route = createRoute([createTrip("Bostancı 15:10, Büyükada 16:20, Bostancı 16:55")]);

    expect(searchTrips([route], TO_BOSTANCI).trips).toMatchObject([
      { departureTime: "16:20", arrivalTime: "16:55", durationMinutes: 35, fromIndex: 1, toIndex: 2 },
    ]);
  });

  it("varış iskelesine uğramayan seferi göstermez", () => {
    const route = createRoute([createTrip("Bostancı 08:20, Kınalıada 08:45, Burgazada 09:00")]);
    expect(searchTrips([route], TO_BUYUKADA).trips).toEqual([]);
  });

  it("tekrar eden seferi bütün günleriyle bir kez gösterir, gece seferini günün sonuna koyar", () => {
    const route = createRoute([
      createTrip("Bostancı 09:25, Büyükada 10:00"),
      createTrip("Bostancı 02:00, Büyükada 03:10", ["holiday"]),
      createTrip("Bostancı 02:00, Büyükada 03:10", ["weekday", "saturday"]),
    ]);

    expect(searchTrips([route], TO_BUYUKADA).trips.map((trip) => [trip.departureTime, trip.runDays])).toEqual([
      ["09:25", ["weekday"]],
      ["02:00", ["weekday", "saturday", "holiday"]],
    ]);
  });

  it("gece yarısını geçen seferin süresini doğru hesaplar", () => {
    const route = createRoute([createTrip("Büyükada 23:30, Bostancı 00:05")]);
    expect(searchTrips([route], TO_BOSTANCI).trips[0].durationMinutes).toBe(35);
  });

  it("yaklaşık ve bilinmeyen varışı ayırır", () => {
    const estimated: TimetableTrip = {
      runDays: ["weekday"],
      stops: [{ station: "Bostancı", time: "08:00" }, { station: "Büyükada", time: "08:35", isEstimated: true }],
    };
    const { trips } = searchTrips([createRoute([estimated, createTrip("Bostancı 09:00, Büyükada")])], TO_BUYUKADA);

    expect(trips.map((trip) => [trip.arrivalTime, trip.isArrivalEstimated, trip.durationMinutes])).toEqual([
      ["08:35", true, 35],
      [undefined, false, undefined],
    ]);
  });

  it("yalnızca sonuçtaki tarifelerin en eski tarihini verir", () => {
    const routes = [
      createRoute([createTrip("Bostancı 08:00, Büyükada 08:35")]),
      createRoute([createTrip("Bostancı 09:00, Büyükada 09:35")], { updatedAt: "2026-12-10T10:00:00.000Z" }),
      createRoute([createTrip("Tuzla 09:00, Pendik 09:35")], { updatedAt: "2026-01-01T10:00:00.000Z" }),
    ];
    expect(searchTrips(routes, TO_BUYUKADA).updatedAt).toBe("2026-12-10T10:00:00.000Z");
  });
});

it("tarifedeki iskeleleri bir kez listeler", () => {
  const route = createRoute([createTrip("Bostancı 08:00, Büyükada 08:35, Bostancı 09:10")]);
  expect(getStations([route])).toEqual(["Bostancı", "Büyükada"]);
});
