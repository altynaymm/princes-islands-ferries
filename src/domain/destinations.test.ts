import { describe, expect, it } from "vitest";
import { clearUnreachable, getDestinations, getSelectableStations } from "./destinations";
import type { TimetableRoute } from "./timetable";

const createRoute = (...trips: string[][]): TimetableRoute => ({
  provider: "sehirhatlari",
  routeId: "test",
  lineName: "Test",
  updatedAt: "2026-12-18T09:00:00Z",
  trips: trips.map((stations) => ({
    runDays: ["weekday"],
    stops: stations.map((station) => ({ station, time: "12:00" })),
  })),
});

const routes = [
  createRoute(["Bostancı", "Heybeliada", "Büyükada", "Bostancı"]),
  createRoute(["Kartal", "Büyükada"]),
  createRoute(["Kadıköy", "Beşiktaş"]),
];

describe("getDestinations", () => {
  it.each([
    ["Bostancı", ["Heybeliada", "Büyükada"]],
    ["Büyükada", ["Bostancı"]],
    ["Kartal", ["Büyükada"]],
    ["Beşiktaş", []],
  ])("%s iskelesinden yalnızca sonraki duraklara gidilir", (from, expected) => {
    expect(getDestinations(routes, from)).toEqual(expected);
  });
});

describe("getSelectableStations", () => {
  const draft = { from: "Kartal", to: "Büyükada" };

  it("varışta yalnızca gidilebilen iskeleleri verir", () => {
    expect(getSelectableStations(routes, draft, "to")).toEqual(["Büyükada"]);
  });

  it("kalkışta ve kalkış seçilmemişken varışta bütün iskeleleri verir", () => {
    expect(getSelectableStations(routes, draft, "from")).toContain("Kadıköy");
    expect(getSelectableStations(routes, { from: null, to: null }, "to")).toContain("Kadıköy");
  });
});

describe("clearUnreachable", () => {
  it("vapur olmayan varışı boşaltır", () => {
    expect(clearUnreachable({ from: "Kartal", to: "Heybeliada" }, routes)).toEqual({
      from: "Kartal",
      to: null,
    });
  });

  it("gidilebilen ya da yarım kalmış seçime dokunmaz", () => {
    const direct = { from: "Bostancı", to: "Heybeliada" };
    const halfway = { from: null, to: "Heybeliada" };
    expect(clearUnreachable(direct, routes)).toBe(direct);
    expect(clearUnreachable(halfway, routes)).toBe(halfway);
  });
});
