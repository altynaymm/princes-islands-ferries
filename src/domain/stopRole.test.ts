import { expect, it } from "vitest";
import { getStopRole } from "./stopRole";

it("durakları biniş ve iniş durağına göre ayırır", () => {
  const journey = { fromIndex: 1, toIndex: 3 };
  const roles = [0, 1, 2, 3, 4].map((index) => getStopRole(index, journey));

  expect(roles).toEqual(["before", "boarding", "onboard", "alighting", "after"]);
});

it("arada durak yoksa biniş ve iniş art arda gelir", () => {
  const journey = { fromIndex: 0, toIndex: 1 };
  expect([0, 1].map((index) => getStopRole(index, journey))).toEqual(["boarding", "alighting"]);
});
