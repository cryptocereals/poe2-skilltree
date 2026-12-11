import assert from "node:assert/strict";
import test from "node:test";

import {
  aggregateTreeStats,
  getSmallPassiveEffectBonus,
  scaleStatText,
} from "./aggregateTreeStats.mjs";

test("aggregates matching numeric stats for allocated nodes", () => {
  const nodes = new Map([
    ["a", { stats: ["10% increased damage", "+20 to maximum Life"] }],
    ["b", { stats: ["5% increased damage", "Allocates a mastery"] }],
    ["c", { stats: ["-20 to maximum Life"] }],
  ]);

  assert.deepEqual(aggregateTreeStats(nodes, ["a", "b", "c"]), [
    { template: "#% increased damage", total: 15, count: 2, isPct: true },
  ]);
});

test("uses class-specific overrides and ignores unallocated or non-numeric nodes", () => {
  const nodes = new Map([
    ["a", { stats: ["10% increased damage"] }],
    ["b", { stats: ["25% increased damage"] }],
  ]);
  const overrides = new Map([
    ["a", { stats: ["12% increased attack damage"] }],
  ]);

  assert.deepEqual(aggregateTreeStats(nodes, ["a"], overrides), [
    {
      template: "#% increased attack damage",
      total: 12,
      count: 1,
      isPct: true,
    },
  ]);
});

test("omits a stat group when positive and negative values cancel out", () => {
  const nodes = new Map([
    ["a", { stats: ["10 to Armour"] }],
    ["b", { stats: ["-10 to Armour"] }],
  ]);

  assert.deepEqual(aggregateTreeStats(nodes, ["a", "b"]), []);
});

test("scales only small passive skills when Hulking Form (+50% Small Passive Effect) is allocated", () => {
  const nodes = new Map([
    ["hulking", { kind: "ascNotable", stats: ["50% increased effect of [SmallPassive|Small Passive] Skills"] }],
    ["smallInt", { kind: "small", stats: ["15% increased Armour", "+5 to Strength"] }],
    ["smallDec", { kind: "small", stats: ["Regenerate 0.2% of maximum Life per second"] }],
    ["notable", { kind: "notable", stats: ["20% increased Armour"] }],
    ["ascSmall", { kind: "ascNormal", stats: ["10% increased Armour"] }],
  ]);

  assert.equal(getSmallPassiveEffectBonus(nodes, ["hulking", "smallInt"]), 50);
  assert.equal(scaleStatText("15% increased Armour", 1.5), "22% increased Armour");
  assert.equal(scaleStatText("+5 to Strength", 1.5), "+7 to Strength");
  assert.equal(
    scaleStatText("Regenerate 0.2% of maximum Life per second", 1.5),
    "Regenerate 0.3% of maximum Life per second",
  );

  const rows = aggregateTreeStats(nodes, ["hulking", "smallInt", "smallDec", "notable", "ascSmall"]);
  const byTemplate = new Map(rows.map((r) => [r.template, r.total]));
  // smallInt 15*1.5=22 + notable 20 + ascSmall 10 = 52
  assert.equal(byTemplate.get("#% increased Armour"), 52);
  assert.equal(byTemplate.get("# to Strength"), 7);
  assert.equal(byTemplate.get("Regenerate #% of maximum Life per second"), 0.3);
});
