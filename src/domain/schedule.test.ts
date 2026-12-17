import { describe, expect, it } from "vitest";
import { filterByProvider, getFirstTrip, splitByTime } from "./schedule";
import { createTrip } from "./testTrip";

const times = (trips: { departureTime: string }[]) => trips.map((trip) => trip.departureTime);

describe("splitByTime", () => {
  const trips = ["15:30", "16:20", "17:30"].map((departureTime) => createTrip({ departureTime }));

  it("geçen, sıradaki ve sonraki seferleri ayırır", () => {
    const result = splitByTime(trips, { runDay: "weekday", minutes: 15 * 60 + 49 });

    expect(times(result.past)).toEqual(["15:30"]);
    expect(result.next?.departureTime).toBe("16:20");
    expect(times(result.upcoming)).toEqual(["17:30"]);
  });

  it("tam kalkış dakikasındaki seferi hâlâ sıradaki sayar", () => {
    const result = splitByTime(trips, { runDay: "weekday", minutes: 16 * 60 + 20 });
    expect(result.next?.departureTime).toBe("16:20");
  });

  it("bugün yapılmayan seferi sıradaki olarak göstermez", () => {
    const saturdayOnly = createTrip({ departureTime: "16:00", runDays: ["saturday"] });
    const result = splitByTime([saturdayOnly, ...trips], { runDay: "weekday", minutes: 950 });

    expect(result.next?.departureTime).toBe("16:20");
    expect(times(result.upcoming)).toContain("16:00");
  });

  it("günün son seferi geçtiyse sıradaki yoktur", () => {
    const result = splitByTime(trips, { runDay: "weekday", minutes: 23 * 60 });
    expect(result.next).toBeNull();
  });
});

describe("getFirstTrip", () => {
  it("istenen günün ilk seferini bulur", () => {
    const trips = [
      createTrip({ departureTime: "07:05", runDays: ["weekday", "saturday"] }),
      createTrip({ departureTime: "07:45" }),
    ];
    expect(getFirstTrip(trips, "holiday")?.departureTime).toBe("07:45");
  });
});

describe("filterByProvider", () => {
  it("taşıyıcı seçilmemişse hepsini döndürür", () => {
    const trips = [createTrip(), createTrip({ provider: "mavimarmara" })];
    expect(filterByProvider(trips, null)).toHaveLength(2);
    expect(filterByProvider(trips, "mavimarmara")).toHaveLength(1);
  });
});
