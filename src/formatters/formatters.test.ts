import { describe, expect, it } from "vitest";
import { createTrip } from "@/domain/testTrip";
import { formatDuration } from "./formatDuration";
import { formatRunDayNote } from "./formatRunDayNote";
import { formatRunDays } from "./formatRunDays";
import { formatTripSummary } from "./formatTripSummary";
import { formatVia } from "./formatVia";
import { formatWait } from "./formatWait";

it("süreyi yazar", () => {
  expect([35, 60, 70, 2880, 7170].map(formatDuration)).toEqual([
    "35 dk",
    "1 sa",
    "1 sa 10 dk",
    "2 gün",
    "4 gün 23 sa",
  ]);
});

it("bekleme süresini yazar", () => {
  expect([0, 31, 465].map(formatWait)).toEqual(["Şimdi", "31 dk sonra", "7 sa 45 dk sonra"]);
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

describe("formatRunDays", () => {
  it.each([
    [["weekday", "saturday", "holiday"], "Her gün yapılır."],
    [["weekday", "saturday"], "Pazar ve resmi tatil günleri yapılmaz."],
    [["holiday"], "Yalnızca pazar ve resmi tatil günleri yapılır."],
  ] as const)("%j → %s", (runDays, expected) => {
    expect(formatRunDays([...runDays])).toBe(expected);
  });
});

describe("formatTripSummary", () => {
  it("varış biliniyorsa saatini ve süreyi yazar", () => {
    const trip = createTrip({ departureTime: "21:45", arrivalTime: "22:55", durationMinutes: 70 });
    expect(formatTripSummary(trip)).toBe("Kalkış 21:45 · varış 22:55 · 1 sa 10 dk");
  });

  it("yaklaşık varışı ~ ile belirtir", () => {
    const trip = createTrip({
      departureTime: "16:20",
      arrivalTime: "16:55",
      durationMinutes: 35,
      isArrivalEstimated: true,
    });
    expect(formatTripSummary(trip)).toBe("Kalkış 16:20 · varış ~16:55 · ~35 dk");
  });

  it("varış bilinmiyorsa yolu yazar", () => {
    expect(formatTripSummary(createTrip({ departureTime: "08:00" }))).toBe("Kalkış 08:00 · Direkt");
  });
});
