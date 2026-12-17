import { describe, expect, it } from "vitest";
import { getIstanbulMoment } from "./istanbulMoment";
import { getTheme } from "./theme";

const themeAt = (dateTime: string) => getTheme(getIstanbulMoment(new Date(`${dateTime}:00+03:00`)));

describe("getTheme", () => {
  it.each([
    ["2026-12-17T07:00", "night"],
    ["2026-12-17T12:00", "day"],
    ["2026-12-17T17:10", "sunset"],
    ["2026-12-17T21:10", "night"],
    ["2026-06-21T18:30", "day"],
    ["2026-06-21T20:30", "sunset"],
  ])("%s → %s", (dateTime, expected) => {
    expect(themeAt(dateTime)).toBe(expected);
  });
});
