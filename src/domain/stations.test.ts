import { describe, expect, it } from "vitest";
import { groupStations, searchStations } from "./stations";

describe("searchStations", () => {
  const stations = ["Kadıköy", "Kabataş", "Büyükada", "Eminönü"];

  it.each([
    ["kadikoy", ["Kadıköy"]],
    ["KADIKÖY", ["Kadıköy"]],
    ["  buyuk ", ["Büyükada"]],
    ["ka", ["Kadıköy", "Kabataş", "Büyükada"]],
    ["izmir", []],
  ])("%s → %j", (query, expected) => {
    expect(searchStations(stations, query)).toEqual(expected);
  });

  it("arama boşsa hepsini döndürür", () => {
    expect(searchStations(stations, "")).toEqual(stations);
  });
});

describe("groupStations", () => {
  it("iskeleleri yakalara göre sıralı gruplar, boş grupları atar", () => {
    expect(groupStations(["Kabataş", "Heybeliada", "Büyükada"])).toEqual([
      { region: "islands", stations: ["Büyükada", "Heybeliada"] },
      { region: "europe", stations: ["Kabataş"] },
    ]);
  });

  it("tanımadığı iskeleyi kaybetmez", () => {
    expect(groupStations(["Yalova"])).toEqual([{ region: "other", stations: ["Yalova"] }]);
  });
});
