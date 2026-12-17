import { describe, expect, it } from "vitest";
import { selectStation, swapJourney } from "./journey";

const journey = { from: "Bostancı", to: "Büyükada" };

it("yönü değiştirir", () => {
  expect(swapJourney(journey)).toEqual({ from: "Büyükada", to: "Bostancı" });
});

describe("selectStation", () => {
  it("yalnızca seçilen alanı değiştirir", () => {
    expect(selectStation(journey, "from", "Kadıköy")).toEqual({ from: "Kadıköy", to: "Büyükada" });
  });

  it("diğer uçtaki iskele seçilirse yönü değiştirir", () => {
    expect(selectStation(journey, "from", "Büyükada")).toEqual(swapJourney(journey));
  });

  it("aynı iskele yeniden seçilirse bir şey değişmez", () => {
    expect(selectStation(journey, "to", "Büyükada")).toEqual(journey);
  });
});
