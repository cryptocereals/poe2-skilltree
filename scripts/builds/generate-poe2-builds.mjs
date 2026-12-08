import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { MOBALYTICS_BUILDS } from "./mobalytics-builds.mjs";
import { THEORYCRAFT_BUILDS } from "./theorycraft-builds.mjs";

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

const RAW_BUILDS = [...MOBALYTICS_BUILDS, ...THEORYCRAFT_BUILDS];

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
    improvements: b.improvements || [],
    patchImpacts,
  };
});

const doc = {
  version: "1.0.0",
  sourceUrl: "https://mobalytics.gg/poe-2/builds",
  generatedAt: "2026-12-08",
  disclaimer:
    "Mobalytics PoE 2 builds cross-referenced against the official English PoE 2 Version 1.0.0 patch notes (poe2db.tw), plus original 1.0.0 Theorycrafting builds crafted around unused 1.0 uniques, skills, supports, and ascendancy reworks.",
  builds,
};

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, JSON.stringify(doc, null, 2));

const counts = { "new-1.0": 0, buffed: 0, nerfed: 0, removed: 0, reworked: 0, theorycraft: 0 };
for (const b of builds) counts[b.verdict] += 1;
console.log(`Wrote ${builds.length} builds to ${outputPath}`);
console.log("By verdict:", counts);
console.log(
  "Min/max matched patch notes per build:",
  Math.min(...builds.map((b) => b.patchImpacts.length)),
  "/",
  Math.max(...builds.map((b) => b.patchImpacts.length)),
);
const zeroHits = builds.filter((b) => b.patchImpacts.length === 0);
if (zeroHits.length) console.log("ZERO HITS:", zeroHits.map((b) => b.id));
