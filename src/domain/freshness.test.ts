import { expect, it } from "vitest";
import { getStaleDays } from "./freshness";

const now = new Date("2026-12-17T18:00:00+03:00");

it.each([
  ["2026-12-17T06:00:00+03:00", null],
  ["2026-12-12T06:00:00+03:00", null],
  ["2026-12-08T06:00:00+03:00", 9],
])("%s → %s", (updatedAt, expected) => {
  expect(getStaleDays(new Date(updatedAt), now)).toBe(expected);
});
