import assert from "node:assert/strict";
import test from "node:test";
import { classifyPatchNote } from "./classify.mjs";
import { countDocumentImpacts, countImpacts, filterPatchCategories } from "./filter.mjs";

test("classifies additions, removals, buffs, nerfs, and neutral changes accurately", () => {
  assert.equal(
    classifyPatchNote({
      text: "Added a new playable class: the Duelist.",
      categoryId: "new-content-and-features",
    }),
    "add",
  );
  assert.equal(
    classifyPatchNote({
      text: "Removed the Gore Spike Ascendancy Passive Skill.",
      categoryId: "ascendancy-changes",
    }),
    "remove",
  );
  assert.equal(
    classifyPatchNote({
      text: "Admixture: Can no longer be obtained.",
      categoryId: "support-gem-changes",
    }),
    "remove",
  );
  assert.equal(
    classifyPatchNote({
      text: "The maximum number of Charm Slots is now 6 was 3.",
      diffs: [{ next: "6", prev: "3", context: "The maximum number of Charm Slots is now 6 was 3." }],
      categoryId: "player-changes",
    }),
    "buff",
  );
  assert.equal(
    classifyPatchNote({
      text: "The Harmony Within Ascendancy Passive Skill now also grants 50% increased Cost Efficiency to Skills used by Totems.",
      categoryId: "ascendancy-changes",
    }),
    "buff",
  );
  assert.equal(
    classifyPatchNote({
      text: "Inevitable Critical Hits granted by the Forced Outcome Keystone now have 50% less Critical Damage Bonus for each time you failed to Critically Hit was 30%.",
      diffs: [{ next: "50%", prev: "30%", context: "now have 50% less Critical Damage Bonus for each time you failed to Critically Hit was 30%." }],
      categoryId: "ascendancy-changes",
    }),
    "nerf",
  );
  assert.equal(
    classifyPatchNote({
      text: "Omens in Amanamu's Void now have a chance to drop was 100%.",
      categoryId: "league-mechanic-changes",
    }),
    "nerf",
  );
  assert.equal(
    classifyPatchNote({
      text: "Fixed a bug where the Skipping Stone Support Gem did not correctly inherit the level of its main gem.",
      categoryId: "bug-fixes",
    }),
    "change",
  );
});

test("filters patch note categories by search query, impact type, and category id", () => {
  const categories = [
    {
      id: "skill-changes",
      name: "Skill Changes",
      items: [
        { id: "1", text: "Banner Skills now require 100 Glory was 200.", group: null, impact: "buff", children: [] },
        { id: "2", text: "Gas clouds no longer detonate.", group: null, impact: "nerf", children: [] },
      ],
    },
    {
      id: "ascendancy-changes",
      name: "Ascendancy Changes",
      items: [
        { id: "3", text: "Removed the Gore Spike Ascendancy Passive Skill.", group: "Blood Mage", impact: "remove", children: [] },
      ],
    },
  ];

  assert.deepEqual(countDocumentImpacts(categories), {
    buff: 1,
    nerf: 1,
    add: 0,
    remove: 1,
    change: 0,
    total: 3,
  });

  const onlyNerfs = filterPatchCategories(categories, { impacts: new Set(["nerf"]) });
  assert.equal(onlyNerfs.length, 1);
  assert.equal(onlyNerfs[0].items.length, 1);
  assert.equal(onlyNerfs[0].items[0].id, "2");

  const byGroupQuery = filterPatchCategories(categories, { query: "blood mage" });
  assert.equal(byGroupQuery.length, 1);
  assert.equal(byGroupQuery[0].id, "ascendancy-changes");

  const counts = countImpacts(categories[0].items);
  assert.equal(counts.total, 2);
  assert.equal(counts.buff, 1);
  assert.equal(counts.nerf, 1);
});
