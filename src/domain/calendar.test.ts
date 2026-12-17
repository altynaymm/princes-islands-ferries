import { describe, expect, it } from "vitest";
import { filterByDayGroup } from "./dayGroup";
import { getIstanbulMoment, getTomorrow } from "./istanbulMoment";
import { getRunDay } from "./runDay";
import { createTrip } from "./testTrip";

const runDayOn = (date: string) => getRunDay(getIstanbulMoment(new Date(`${date}T12:00:00+03:00`)));

describe("getIstanbulMoment", () => {
  it("telefonun saat diliminden bağımsız olarak İstanbul saatini verir", () => {
    const moment = getIstanbulMoment(new Date("2026-12-17T22:30:00Z"));
    expect(moment).toEqual({ year: 2026, month: 12, day: 18, weekday: 5, minutes: 90 });
  });

  it("yıl sonunda yarını doğru bulur", () => {
    expect(getTomorrow(new Date("2026-12-31T12:00:00+03:00"))).toMatchObject({ year: 2027, month: 1, day: 1 });
  });
});

describe("getRunDay", () => {
  it.each([
    ["2026-12-17", "weekday"],
    ["2026-12-19", "saturday"],
    ["2026-12-20", "holiday"],
    ["2027-01-01", "holiday"],
    ["2027-03-10", "holiday"],
  ])("%s → %s", (date, expected) => {
    expect(runDayOn(date)).toBe(expected);
  });
});

describe("filterByDayGroup", () => {
  it("yalnızca cumartesi yapılan seferi hafta içi sekmesinde tutar", () => {
    const trips = [createTrip({ runDays: ["saturday", "holiday"] }), createTrip({ runDays: ["holiday"] })];
    expect(filterByDayGroup(trips, "weekdays")).toHaveLength(1);
    expect(filterByDayGroup(trips, "holidays")).toHaveLength(2);
  });
});
