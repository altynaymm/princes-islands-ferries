import { describe, expect, it } from "vitest";
import { canSendReport, createReport, getTripSubject } from "./report";
import type { Trip } from "./trip";

const JOURNEY = { from: "Burgazada", to: "Beşiktaş" };

describe("getTripSubject", () => {
  it("vapurun ilk durağını değil, yolcunun bindiği ve indiği iskeleleri alır", () => {
    const trip = {
      stops: [{ station: "Büyükada" }, { station: "Burgazada" }, { station: "Beşiktaş" }],
      fromIndex: 1,
      toIndex: 2,
      departureTime: "09:05",
    } as Trip;

    expect(getTripSubject(trip)).toEqual({ ...JOURNEY, departureTime: "09:05" });
  });
});

describe("createReport", () => {
  const optional = { field: "actualTime", isRequired: false } as const;

  it("yazılan saati sorunun alanına koyar, seferin kendi saatini korur", () => {
    const subject = { ...JOURNEY, departureTime: "09:05" };
    expect(createReport(subject, "wrong-time", optional, "09:15")).toEqual({
      ...subject,
      kind: "wrong-time",
      actualTime: "09:15",
    });
  });

  it("boş bırakılan ya da sorulmayan saati göndermez", () => {
    const expected = { ...JOURNEY, kind: "wrong-stops" };
    expect(createReport(JOURNEY, "wrong-stops", optional, "")).toEqual(expected);
    expect(createReport(JOURNEY, "wrong-stops", undefined, "09:15")).toEqual(expected);
  });
});

describe("canSendReport", () => {
  it("yalnızca zorunlu saat boşken beklenir", () => {
    const required = { field: "departureTime", isRequired: true } as const;
    expect(canSendReport(required, "")).toBe(false);
    expect(canSendReport(required, "09:15")).toBe(true);
    expect(canSendReport(undefined, "")).toBe(true);
  });
});
