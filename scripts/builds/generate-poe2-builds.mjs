import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { MOBALYTICS_1_0_BUILDS } from "./mobalytics-1-0.mjs";
import { MOBALYTICS_LEGACY_A } from "./mobalytics-legacy-a.mjs";
import { MOBALYTICS_LEGACY_B } from "./mobalytics-legacy-b.mjs";
import { THEORYCRAFT_CLASSES } from "./theorycraft-classes.mjs";
import { THEORYCRAFT_REWORKS } from "./theorycraft-reworks.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..", "..");
const patchNotesPath = path.join(root, "data", "patch-notes", "poe2-1.0.0.json");
const outputPath = path.join(root, "data", "builds", "poe2-builds.json");

const patchDoc = JSON.parse(fs.readFileSync(patchNotesPath, "utf8"));
const allNotes = [];
for (const cat of patchDoc.categories) {
  for (const item of cat.items) {
    allNotes.push({
      id: item.id,
      category: cat.name,
      categoryId: cat.id,
      group: item.group,
      impact: item.impact,
      text: item.text,
    });
    for (const child of item.children || []) {
      allNotes.push({
        id: child.id,
        category: cat.name,
        categoryId: cat.id,
        group: child.group || item.group,
        impact: child.impact,
        text: `${item.text} — ${child.text}`,
      });
    }
  }
}

function findNotes(matchers, limit = 7) {
  const seen = new Set();
  const hits = [];
  for (const rule of matchers) {
    for (const note of allNotes) {
      if (seen.has(note.id)) continue;
      if (rule.categoryId && note.categoryId !== rule.categoryId) continue;
      if (rule.exclude && rule.exclude.test(note.text)) continue;
      const hay = note.group ? `${note.group}: ${note.text}` : note.text;
      if (rule.re.test(hay)) {
        seen.add(note.id);
        hits.push({
          id: note.id,
          category: note.category,
          impact: note.impact,
          text: note.text,
        });
        if (hits.length >= limit) return hits;
      }
    }
  }
  return hits;
}

const entityLinks = new Map();
const entityImages = patchDoc.entityImages || {};
const entityTooltips = patchDoc.entityTooltips || {};

function collectLinks(items) {
  for (const item of items) {
    for (const seg of item.segments || []) {
      if (seg.type === "link" && seg.href && seg.text) {
        const key = seg.text.trim();
        if (key.length >= 3 && !entityLinks.has(key.toLowerCase())) {
          entityLinks.set(key.toLowerCase(), {
            name: key,
            href: seg.href,
            kind: seg.kind || "keyword",
          });
        }
      }
    }
    collectLinks(item.children || []);
  }
}
for (const cat of patchDoc.categories) collectLinks(cat.items);

// Also index every tooltip title directly so names mentioned in builds match even if not linked in a segment
for (const [href, tip] of Object.entries(entityTooltips)) {
  const title = (tip.title || "").trim();
  if (title.length >= 3 && !entityLinks.has(title.toLowerCase())) {
    const kind = tip.style === "unique" ? "unique" : tip.style === "gem" ? "gem" : "keyword";
    entityLinks.set(title.toLowerCase(), { name: title, href, kind });
  }
}

const allEntityEntries = [...entityLinks.values()]
  .filter((e) => entityTooltips[e.href] || entityImages[e.href])
  .sort((a, b) => b.name.length - a.name.length);

function collectMatchedEntities(buildsList) {
  const used = {};
  const corpus = buildsList
    .map((b) =>
      [
        ...b.skills,
        b.verdictReason,
        b.engineLoop || "",
        b.mappingPlaystyle || "",
        b.bossingPlaystyle || "",
        ...(b.improvements || []),
        ...b.patchImpacts.map((p) => p.text),
      ].join("\n"),
    )
    .join("\n")
    .toLowerCase();

  for (const entry of allEntityEntries) {
    const lower = entry.name.toLowerCase();
    // Skip very generic single words that would create noisy links in prose
    if (["hit", "all", "one", "life", "mana", "fire", "cold", "wind", "bow", "mace", "trap", "traps", "crit", "tank", "bear", "wolf", "rage", "block", "guard", "spell", "attack", "speed", "chaos", "skill", "skills", "damage", "poison", "ignite", "freeze", "shock", "bleed", "totem", "totems", "minion", "minions", "cursed", "curse", "curses", "charge", "charges", "spirit", "armour", "evasion", "energy"].includes(lower)) {
      continue;
    }
    if (corpus.includes(lower)) {
      used[entry.name] = {
        href: entry.href,
        kind: entry.kind,
        image: entityImages[entry.href],
        tooltip: entityTooltips[entry.href],
      };
    }
  }
  return used;
}

const RAW_BUILDS = [
  ...MOBALYTICS_1_0_BUILDS,
  ...MOBALYTICS_LEGACY_A,
  ...MOBALYTICS_LEGACY_B,
  ...THEORYCRAFT_CLASSES,
  ...THEORYCRAFT_REWORKS,
];

const builds = RAW_BUILDS.map((b) => {
  const patchImpacts = findNotes(b.matchers);
  const era = b.era || (b.patch === "1.0" ? "1.0" : "legacy");
  return {
    id: b.id,
    title: b.title,
    author: b.author,
    updated: b.updated,
    patch: b.patch,
    era,
    className: b.className,
    ascendancy: b.ascendancy,
    role: b.role,
    favorites: b.favorites,
    url: b.slug ? `https://mobalytics.gg/poe-2/builds/${b.slug}` : undefined,
    skills: b.skills,
    verdict: b.verdict,
    verdictReason: b.verdictReason,
    engineLoop: b.engineLoop,
    mappingPlaystyle: b.mappingPlaystyle,
    bossingPlaystyle: b.bossingPlaystyle,
    improvements: b.improvements || [],
    patchImpacts,
  };
});

const entities = collectMatchedEntities(builds);

const doc = {
  version: "1.0.0",
  sourceUrl: "https://mobalytics.gg/poe-2/builds",
  generatedAt: "2026-12-08",
  disclaimer:
    "17 live Mobalytics PoE 2 v1.0 builds + 38 v0.5.5/0.5 legacy builds analyzed against official English PoE 2 Version 1.0.0 patch notes (poe2db.tw), with Mapping & Bossing playstyles and 22 deep 1.0.0 Theorycrafting builds.",
  entities,
  builds,
};

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, JSON.stringify(doc, null, 2));

const counts = { "new-1.0": 0, buffed: 0, nerfed: 0, removed: 0, reworked: 0, theorycraft: 0 };
for (const b of builds) counts[b.verdict] += 1;
console.log(`Wrote ${builds.length} builds with ${Object.keys(entities).length} hoverable poe2db entities to ${outputPath}`);
console.log("By verdict:", counts);
console.log(
  "Min/max matched patch notes per build:",
  Math.min(...builds.map((b) => b.patchImpacts.length)),
  "/",
  Math.max(...builds.map((b) => b.patchImpacts.length)),
);
const zeroHits = builds.filter((b) => b.patchImpacts.length === 0);
if (zeroHits.length) console.log("ZERO HITS:", zeroHits.map((b) => b.id));
