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

test("the 12-week revenue chart starts on a Monday and ends the day before this week", () => {
  assert.equal(ryo.dailyRevenue.length, 84);
  assert.equal(ryo.dailyRevenue[0].label, "18 May");
  assert.equal(ryo.dailyRevenue.at(-1).label, "9 Aug");
  assert.equal(new Date(2026, 4, 18).getDay(), 1);
});

test("the average on the revenue chart is the average of the chart", () => {
  const mean = ryo.dailyRevenue.reduce((sum, d) => sum + d.value, 0) / ryo.dailyRevenue.length;
  assert.equal(ryo.dailyRevenueMean, Math.round(mean));
});

test("hot weather lifts iced drinks, lowers hot ones and leaves food alone", () => {
  const lift = (id) => ryo.demandLift(ryo.itemById(id));
  assert.equal(lift("iml"), ryo.weather.icedLiftPct);
  assert.equal(lift("sml"), ryo.weather.icedLiftPct);
  assert.equal(lift("hml"), ryo.weather.hotDragPct);
  assert.equal(lift("mc"), 0);
  assert.equal(lift("tin"), 0);
});

test("a confidence from the model always lands between 0 and 1", () => {
  assert.equal(ryo.asConfidence(0.86), 0.86);
  assert.equal(ryo.asConfidence(86), 0.86); // written as a percentage
  assert.equal(ryo.asConfidence(250), 1);
  assert.equal(ryo.asConfidence(-1), 0);
});

test("running the same week again replaces it, and only the last 12 weeks are kept", () => {
  const week = (n) => ({ weekOf: `week ${n}`, moves: [] });
  let weeks = [];
  for (let n = 1; n <= 14; n++) weeks = ryo.keepWeek(weeks, week(n));
  weeks = ryo.keepWeek(weeks, { ...week(14), moves: ["again"] });
  assert.equal(weeks.length, 12);
  assert.deepEqual(weeks[0], { weekOf: "week 14", moves: ["again"] });
  assert.equal(weeks[1].weekOf, "week 13");
});

test("the cookie upsell is worth what its own method says, everywhere it is mentioned", () => {
  const move = ryo.moves.find((m) => m.itemId === "bsc");
  const extraCookies = ryo.itemById("iml").weeklyVelocity * (0.15 - 0.07);
  const worth = Math.round(extraCookies * ryo.itemById("bsc").price);
  assert.equal(move.predicted.revenue, worth);
  const card = ryo.staffCards.find((c) => c.instruction.includes("Black Sesame Cookie"));
  for (const text of [move.impactLine, move.rationale, ryo.opinion, card.metric]) assert.match(text, new RegExp(`£${worth}\\b`));
});

test("the loaf saving is the loaves not baked, at what they cost", () => {
  const move = ryo.moves.find((m) => m.itemId === "mbl");
  const loaf = ryo.itemById("mbl");
  const [baked, target] = [140, 100];
  const saved = Math.round((baked - target) * loaf.cost);
  assert.equal(move.predicted.wasteSaved, saved);
  assert.match(move.impactLine, new RegExp(`£${saved} waste`));
  const wasted = Math.round((baked - loaf.weeklyVelocity) * loaf.cost);
  assert.equal(move.evidence.find((e) => e.label === "Waste cost").value, `£${wasted}/wk`);
});
