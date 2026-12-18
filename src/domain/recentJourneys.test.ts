import { describe, expect, it } from "vitest";
import type { Journey } from "./journey";
import { addRecentJourney, getRecentJourneys } from "./recentJourneys";
import type { TimetableRoute } from "./timetable";

const toBuyukada = (from: string): Journey => ({ from, to: "Büyükada" });

describe("addRecentJourney", () => {
  it("en yeniyi başa koyar, en fazla üç yolculuk tutar", () => {
    const recent = ["Bostancı", "Kartal", "Kabataş", "Kadıköy"]
      .map(toBuyukada)
      .reduce(addRecentJourney, []);
    expect(recent.map(({ from }) => from)).toEqual(["Kadıköy", "Kabataş", "Kartal"]);
  });

  it("aynı yolculuğu tekrar etmez, dönüş yönünü ayrı sayar", () => {
    const back = { from: "Büyükada", to: "Bostancı" };
    const recent = [toBuyukada("Bostancı"), back, toBuyukada("Bostancı")].reduce(
      addRecentJourney,
      [],
    );
    expect(recent).toEqual([toBuyukada("Bostancı"), back]);
  });
});

describe("getRecentJourneys", () => {
  const route = {
    provider: "sehirhatlari",
    lineName: "Bostancı – Adalar Ring",
    updatedAt: "2026-12-18T09:00:00Z",
    trips: [
      {
        runDays: ["weekday"],
        stops: [
          { station: "Bostancı", time: "12:30" },
          { station: "Büyükada", time: "13:05" },
        ],
      },
    ],
  } as TimetableRoute;

  it("sıradaki seferi ekler, seferi kalmayan yolculuğu göstermez", () => {
    const now = new Date("2026-12-18T12:20:00+03:00");
    const recent = getRecentJourneys([toBuyukada("Yalova"), toBuyukada("Bostancı")], [route], now);

    expect(recent).toHaveLength(1);
    expect(recent[0]).toMatchObject({ journey: { from: "Bostancı" }, waitMinutes: 10 });
  });
});
