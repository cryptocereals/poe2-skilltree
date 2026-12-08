import assert from "node:assert/strict";
import test from "node:test";
import { countBuildEras, countBuildVerdicts, filterBuilds, getBuildClasses } from "./filter.mjs";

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
    mappingPlaystyle: "Chain Whirling Blades through packs.",
    bossingPlaystyle: "Stack Viper Strike on bosses.",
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
    improvements: ["Rebuild around Exsanguinate."],
    patchImpacts: [{ id: "pn-2", category: "Ascendancy", impact: "remove", text: "Removed Gore Spike" }],
  },
  {
    id: "tc-cyclone",
    title: "Cyclone & Worldcutter Master at Arms",
    author: "Theorycraft · 1.0.0",
    patch: "1.0",
    era: "theorycraft",
    className: "Duelist",
    ascendancy: "Master at Arms",
    role: "Theorycraft · Mapper",
    skills: ["Cyclone", "Worldcutter"],
    verdict: "theorycraft",
    verdictReason: "Unused 1.0 Duelist skills.",
    engineLoop: "Zerphi's Serape Soul Eater spins Cyclone rapidly.",
    mappingPlaystyle: "Hold Cyclone across corridors.",
    bossingPlaystyle: "Finish with Worldcutter.",
    improvements: ["Use Hiltless and Brutality II."],
    patchImpacts: [{ id: "pn-3", category: "New Class: The Duelist", impact: "add", text: "New Skill: Cyclone." }],
  },
];

test("counts verdicts, eras, and lists sorted build classes", () => {
  assert.deepEqual(countBuildVerdicts(SAMPLE), {
    "new-1.0": 1,
    buffed: 0,
    nerfed: 0,
    removed: 1,
    reworked: 0,
    theorycraft: 1,
    total: 3,
  });
  assert.deepEqual(countBuildEras(SAMPLE), {
    all: 3,
    "1.0": 1,
    legacy: 1,
    theorycraft: 1,
  });
  assert.deepEqual(getBuildClasses(SAMPLE), ["Duelist", "Shadow", "Witch"]);
});

test("filters builds by era, verdict, class, and query including playstyles and engineLoop", () => {
  assert.equal(filterBuilds(SAMPLE, { era: "1.0" }).length, 1);
  assert.equal(filterBuilds(SAMPLE, { era: "theorycraft" })[0].id, "tc-cyclone");
  assert.equal(filterBuilds(SAMPLE, { verdicts: new Set(["removed"]) })[0].id, "blood-mage");
  assert.equal(filterBuilds(SAMPLE, { className: "Witch" })[0].id, "blood-mage");
  assert.equal(filterBuilds(SAMPLE, { query: "gore spike" })[0].id, "blood-mage");
  assert.equal(filterBuilds(SAMPLE, { query: "hiltless" })[0].id, "tc-cyclone");
  assert.equal(filterBuilds(SAMPLE, { query: "soul eater" })[0].id, "tc-cyclone");
  assert.equal(filterBuilds(SAMPLE, { query: "whirling blades" })[0].id, "shadow-1");
});
