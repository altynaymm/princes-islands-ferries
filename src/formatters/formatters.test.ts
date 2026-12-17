import { describe, expect, it } from "vitest";
import { createTrip } from "@/domain/testTrip";
import { formatDuration } from "./formatDuration";
import { formatRunDayNote } from "./formatRunDayNote";
import { formatVia } from "./formatVia";
import { formatWait } from "./formatWait";

it("süreyi yazar", () => {
  expect([35, 60, 70].map(formatDuration)).toEqual(["35 dk", "1 sa", "1 sa 10 dk"]);
});

it("bekleme süresini yazar", () => {
  expect([0, 31].map(formatWait)).toEqual(["Şimdi", "31 dk sonra"]);
});

describe("formatVia", () => {
  const stops = ["Bostancı", "Heybeliada", "Burgazada", "Büyükada"].map((station) => ({ station }));

  it.each([
    [1, "Direkt"],
    [2, "Heybeliada üzerinden"],
    [3, "2 durak üzerinden"],
  ])("varış durağı %i → %s", (toIndex, expected) => {
    expect(formatVia(createTrip({ stops, toIndex }))).toBe(expected);
  });
});

it("cumartesi farkını yalnızca hafta içi sekmesinde belirtir", () => {
  const weekdayOnly = createTrip({ runDays: ["weekday"] });
  expect(formatRunDayNote(weekdayOnly, "weekdays")).toBe("Cumartesi yapılmaz");
  expect(formatRunDayNote(createTrip({ runDays: ["holiday"] }), "holidays")).toBeNull();
});
