// The numbers behind the screens. Run with: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import * as ryo from "../src/lib/ryo.ts";

test("the day's forecast is the sum of the table under it", () => {
  const { dayparts, totalUnits, busiest, icedShare } = ryo.forecast;
  const units = (d) => d.drinks + d.seasonal + d.pastry + d.retail;
  assert.equal(totalUnits, dayparts.reduce((sum, d) => sum + units(d), 0));
  assert.equal(busiest.units, Math.max(...dayparts.map(units)));
  const drinks = (d) => d.drinks + d.seasonal;
  const iced = dayparts.reduce((sum, d) => sum + drinks(d) * d.icedShare, 0) / dayparts.reduce((sum, d) => sum + drinks(d), 0);
  assert.equal(Math.round(iced * 100), Math.round(icedShare * 100));
});
