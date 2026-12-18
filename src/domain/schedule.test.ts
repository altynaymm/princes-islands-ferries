import { describe, expect, it } from "vitest";
import { getUpcomingTrips } from "./schedule";
import { createTrip } from "./testTrip";
import type { RunDay, Trip } from "./trip";

const upcomingAt = (trips: Trip[], dateTime: string) =>
  getUpcomingTrips(trips, new Date(`${dateTime}:00+03:00`));

const timesAt = (trips: Trip[], dateTime: string) =>
  upcomingAt(trips, dateTime).map(({ trip }) => trip.departureTime);

const createTrips = (times: string[], runDays?: RunDay[]) =>
  times.map((departureTime) => createTrip({ departureTime, ...(runDays && { runDays }) }));

describe("getUpcomingTrips", () => {
  const daily = createTrips(["04:45", "12:00", "23:00", "00:00", "02:00"]);

  it.each([
    ["2026-12-17T04:00", ["04:45", "12:00", "23:00", "00:00", "02:00"]],
    ["2026-12-17T12:30", ["23:00", "00:00", "02:00", "04:45", "12:00"]],
    ["2026-12-17T23:30", ["00:00", "02:00", "04:45", "12:00", "23:00"]],
    ["2026-12-18T02:30", ["04:45", "12:00", "23:00", "00:00", "02:00"]],
  ])("%s: sıradakinden başlayıp bir tur döner", (dateTime, expected) => {
    expect(timesAt(daily, dateTime)).toEqual(expected);
  });

  it.each([
    ["2026-12-17T23:30", 30],
    ["2026-12-18T00:00", 0],
    ["2026-12-18T02:30", 135],
  ])("%s: sıradaki sefere %i dakika var", (dateTime, expected) => {
    expect(upcomingAt(daily, dateTime)[0].waitMinutes).toBe(expected);
  });

  describe("tarife değişen günlerde", () => {
    const trips = [
      ...createTrips(["07:00"], ["holiday"]),
      ...createTrips(["07:05"], ["weekday", "saturday"]),
      ...createTrips(["12:00", "23:00"]),
      ...createTrips(["13:00"], ["weekday"]),
    ];

    it.each([
      ["cuma → cumartesi", "2026-12-18T15:00", ["23:00", "07:05", "12:00"]],
      ["cumartesi → pazar", "2026-12-19T15:00", ["23:00", "07:00", "12:00"]],
      ["pazar → pazartesi", "2026-12-20T15:00", ["23:00", "07:05", "12:00", "13:00"]],
      ["perşembe → yılbaşı", "2026-12-31T15:00", ["23:00", "07:00", "12:00"]],
    ])("%s", (_, dateTime, expected) => {
      expect(timesAt(trips, dateTime)).toEqual(expected);
    });
  });

  it("yalnızca hafta sonu çalışan hatta cumartesiyi bulur", () => {
    const weekendOnly = createTrips(["10:00"], ["saturday", "holiday"]);
    const upcoming = upcomingAt(weekendOnly, "2026-12-17T10:00");
    expect(upcoming.map(({ waitMinutes }) => waitMinutes)).toEqual([2 * 24 * 60]);
  });

  it("sefer yoksa boş döner", () => {
    expect(upcomingAt([], "2026-12-17T10:00")).toEqual([]);
  });
});
