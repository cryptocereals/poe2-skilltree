import assert from "node:assert/strict";
import test from "node:test";
import { countBuildVerdicts, filterBuilds, getBuildClasses } from "./filter.mjs";

const SAMPLE = [
  {
    id: "shadow-1",
    title: "[1.0] Shadow Levelling",
    author: "GuyThatDies",
    patch: "1.0",
    era: "1.0",
    className: "Shadow",
    ascendancy: "Shadow",
    role: "Leveling",
    skills: ["Daggers"],
    verdict: "new-1.0",
    verdictReason: "New Shadow class.",
    patchImpacts: [{ id: "pn-1", category: "New Content", impact: "add", text: "Added Shadow" }],
  },
  {
    id: "blood-mage",
    title: "[0.5.5] 100% Crit Blood Mage",
    author: "ImJustAnthony",
    patch: "0.5.5",
    era: "legacy",
    className: "Witch",
    ascendancy: "Blood Mage",
    role: "End Game",
    skills: ["Gore Spike"],
    verdict: "removed",
    verdictReason: "Gore Spike removed.",
    patchImpacts: [{ id: "pn-2", category: "Ascendancy", impact: "remove", text: "Removed Gore Spike" }],
  },
];

test("counts verdicts and lists sorted build classes", () => {
  assert.deepEqual(countBuildVerdicts(SAMPLE), {
    "new-1.0": 1,
    buffed: 0,
    nerfed: 0,
    removed: 1,
    reworked: 0,
    total: 2,
  });
  assert.deepEqual(getBuildClasses(SAMPLE), ["Shadow", "Witch"]);
});

test("filters builds by era, verdict, class, and query", () => {
  assert.equal(filterBuilds(SAMPLE, { era: "1.0" }).length, 1);
  assert.equal(filterBuilds(SAMPLE, { verdicts: new Set(["removed"]) })[0].id, "blood-mage");
  assert.equal(filterBuilds(SAMPLE, { className: "Witch" })[0].id, "blood-mage");
  assert.equal(filterBuilds(SAMPLE, { query: "gore spike" })[0].id, "blood-mage");
});
