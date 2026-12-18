import { describe, expect, it } from "vitest";
import { getServiceTime, toServiceMinutes } from "./serviceDay";

const at = (dateTime: string) => new Date(`${dateTime}:00+03:00`);

describe("toServiceMinutes", () => {
  it("günü 04:00'ten başlatır, gece yarısından sonrasını sona koyar", () => {
    expect(toServiceMinutes("04:00")).toBe(0);
    expect(toServiceMinutes("23:59")).toBeLessThan(toServiceMinutes("00:00"));
    expect(toServiceMinutes("03:59")).toBe(24 * 60 - 1);
  });
});

describe("getServiceTime", () => {
  it.each([
    ["2026-12-19T03:59", "weekday"],
    ["2026-12-19T04:00", "saturday"],
    ["2026-12-20T01:00", "saturday"],
    ["2026-12-21T01:00", "holiday"],
    ["2027-01-01T01:00", "weekday"],
  ])("%s → %s", (dateTime, expected) => {
    expect(getServiceTime(at(dateTime)).runDay).toBe(expected);
  });
});

describe("getServiceTime, sonraki günler", () => {
  it("cumartesi gecesi ertesi tarife günü pazardır ve henüz başlamamıştır", () => {
    expect(getServiceTime(at("2026-12-19T23:00"), 1)).toEqual({ runDay: "holiday", minutes: -300 });
  });
});
