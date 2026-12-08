import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { classifyPatchNote } from "../../app/src/features/patchNotes/classify.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..", "..");

function decodeEntities(value) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#039;|&#39;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)));
}

function stripTags(html) {
  return decodeEntities(html.replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();
}

function slugify(label) {
  return label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const CLASS_NAMES = new Set([
  "duelist", "shadow", "druid", "mercenary", "witch",
  "monk", "sorceress", "huntress", "ranger", "warrior",
]);

function resolvePoe2dbHref(rawHref) {
  if (!rawHref || rawHref.startsWith("#")) return null;
  if (/^https?:\/\//i.test(rawHref)) return rawHref;
  if (rawHref.startsWith("/")) return `https://poe2db.tw${rawHref}`;
  return `https://poe2db.tw/us/${rawHref}`;
}

function classifyLinkKind(classAttr) {
  const cls = (classAttr || "").trim();
  const lower = cls.toLowerCase();
  if (lower.includes("uniqueitem")) return "unique";
  if (lower.includes("gem_red")) return "gem-red";
  if (lower.includes("gem_green")) return "gem-green";
  if (lower.includes("gem_blue")) return "gem-blue";
  if (lower.includes("gemitem")) return "gem";
  if (lower.includes("passiveskills") || lower.includes("notableitem")) return "passive";
  if (lower.includes("whiteitem") || lower.includes("itemclasses")) return "item";
  if (lower.includes("keywordpopups")) return "keyword";
  if (lower.includes("worldareas") || lower.includes("quest") || lower.includes("npcs")) return "world";
  if (CLASS_NAMES.has(lower)) return "class";
  return "keyword";
}

function poe2dbSlugUrl(name) {
  const slug = name.trim().replace(/\s+/g, "_");
  return `https://poe2db.tw/us/${encodeURIComponent(slug).replace(/%27/g, "'")}`;
}

function autoLinkAddedOrSubject(segments, categoryId) {
  const result = [];
  for (let i = 0; i < segments.length; i += 1) {
    const seg = segments[i];
    if (seg.type !== "text") {
      result.push(seg);
      continue;
    }

    // Auto-link "Added a new ..." or "New Unique item / New ... Skill / Reworked Unique item: <Name>."
    const addedMatch = seg.text.match(
      /^((?:Added a new|New|Reworked)\s+(?:Unique(?:\s+item)?|[A-Za-z ]*Skill|Lineage Support Gem|Support Gem):\s+)([A-Z][A-Za-z0-9'’\- ]+?)(\.?)$/,
    );
    if (addedMatch && i === 0 && segments.length === 1) {
      const [, prefix, name, dot] = addedMatch;
      const kind = /Unique/i.test(prefix) ? "unique" : "gem";
      result.push({ type: "text", text: prefix.trimEnd() });
      result.push({ type: "link", text: name, href: poe2dbSlugUrl(name), kind });
      if (dot) result.push({ type: "text", text: dot });
      continue;
    }

    // Auto-link unlinked "Subject:" at start of Skill / Support / Unique / Item / Passive entries
    if (
      i === 0
      && ["skill-changes", "support-gem-changes", "unique-item-changes", "item-changes", "passive-skill-tree-changes"].includes(categoryId)
    ) {
      const subjMatch = seg.text.match(/^([A-Z][A-Za-z0-9'’\- ]{1,42})(:[\s\S]*)$/);
      if (subjMatch) {
        const [, name, rest] = subjMatch;
        const kind =
          categoryId === "unique-item-changes"
            ? "unique"
            : categoryId === "item-changes"
              ? "item"
              : categoryId === "passive-skill-tree-changes"
                ? "passive"
                : "gem";
        result.push({ type: "link", text: name, href: poe2dbSlugUrl(name), kind });
        result.push({ type: "text", text: rest });
        continue;
      }
    }

    result.push(seg);
  }
  return result;
}

function splitPreviouslySegments(segments, diffs) {
  const out = [];
  let runningText = "";
  const prevRe = /\((previously\s+[^)]+)\)/gi;

  for (const seg of segments) {
    if (seg.type !== "text" || !/\(previously\s+/i.test(seg.text)) {
      out.push(seg);
      runningText += ` ${seg.text}`;
      continue;
    }

    let cursor = 0;
    let m;
    prevRe.lastIndex = 0;
    while ((m = prevRe.exec(seg.text)) !== null) {
      const before = seg.text.slice(cursor, m.index).trim();
      if (before) {
        out.push({ type: "text", text: before });
        runningText += ` ${before}`;
      }
      const prevPhrase = m[1].trim();
      const prevVal = prevPhrase.replace(/^previously\s+/i, "").trim();
      out.push({ type: "was", text: prevPhrase });

      const contextText = `${runningText.slice(-160)} (${prevPhrase})`.trim();
      const numMatch = runningText
        .slice(-140)
        .match(/([+-]?\d+(?:\.\d+)?(?:\s*[–—-]\s*[+-]?\d+(?:\.\d+)?)?%?)(?!.*\d)/);
      diffs.push({
        next: numMatch ? numMatch[1] : runningText.slice(-30).trim(),
        prev: prevVal,
        context: contextText,
      });

      runningText += ` (${prevPhrase})`;
      cursor = m.index + m[0].length;
    }

    const tail = seg.text.slice(cursor).trim();
    if (tail) {
      out.push({ type: "text", text: tail });
      runningText += ` ${tail}`;
    }
  }

  return out;
}

function parseSegmentsAndDiffs(innerHtml, categoryId) {
  const mainHtml = innerHtml.replace(/<ul\b[\s\S]*$/i, "");
  const tokenRegex = /<span\s+class="(new|was)"[^>]*>([\s\S]*?)<\/span>|<a\b([^>]*)>([\s\S]*?)<\/a>/gi;
  const segments = [];
  const diffs = [];

  let cursor = 0;
  let match;
  let pendingNew = null;

  while ((match = tokenRegex.exec(mainHtml)) !== null) {
    if (match.index > cursor) {
      const text = stripTags(mainHtml.slice(cursor, match.index));
      if (text) segments.push({ type: "text", text });
    }

    if (match[1]) {
      const kind = match[1].toLowerCase();
      const text = stripTags(match[2]);
      if (text) {
        segments.push({ type: kind, text });
        if (kind === "new") {
          const beforeText = stripTags(mainHtml.slice(Math.max(0, match.index - 120), match.index));
          pendingNew = { next: text, context: beforeText };
        } else if (kind === "was") {
          const prev = text.replace(/^was\s+/i, "").trim();
          const contextText = stripTags(
            mainHtml.slice(Math.max(0, match.index - 140), Math.min(mainHtml.length, match.index + 60)),
          );
          if (pendingNew) {
            diffs.push({ next: pendingNew.next, prev, context: contextText });
            pendingNew = null;
          } else {
            const beforeText = stripTags(mainHtml.slice(Math.max(0, match.index - 180), match.index));
            const numMatch = beforeText.match(/(-?\d+(?:\.\d+)?(?:\s*[–—-]\s*-?\d+(?:\.\d+)?)?%?)(?!.*\d)/);
            diffs.push({
              next: numMatch ? numMatch[1] : beforeText.slice(-30),
              prev,
              context: contextText,
            });
          }
        }
      }
    } else {
      const attrs = match[3] || "";
      const text = stripTags(match[4] || "");
      const rawHref = (attrs.match(/href=['"]([^'"]+)['"]/i) || [])[1] || "";
      const classAttr = (attrs.match(/class=['"]([^'"]+)['"]/i) || [])[1] || "";
      const href = resolvePoe2dbHref(rawHref);
      if (text) {
        if (href) {
          segments.push({ type: "link", text, href, kind: classifyLinkKind(classAttr) });
        } else {
          segments.push({ type: "text", text });
        }
      }
    }

    cursor = match.index + match[0].length;
  }

  if (cursor < mainHtml.length) {
    const tail = stripTags(mainHtml.slice(cursor));
    if (tail) segments.push({ type: "text", text: tail });
  }

  const withPrev = splitPreviouslySegments(segments, diffs);
  const enrichedSegments = autoLinkAddedOrSubject(withPrev, categoryId);
  const plainText = enrichedSegments
    .map((s) => s.text)
    .join(" ")
    .replace(/\s+([.,;:!?)])/g, "$1")
    .replace(/\(\s+/g, "(")
    .trim();
  const subjectMatch = plainText.match(/^([A-Z][A-Za-z0-9'’\- ]{1,48}):\s+/);
  const subject = subjectMatch ? subjectMatch[1].trim() : null;

  return { segments: enrichedSegments, diffs, text: plainText, subject };
}

function extractTopLevelListItems(ulContent) {
  const items = [];
  let depth = 0;
  let itemStart = -1;
  const tagRegex = /<\/?(?:li|ul)\b[^>]*>/gi;
  let match;

  while ((match = tagRegex.exec(ulContent)) !== null) {
    const tag = match[0].toLowerCase();
    if (tag.startsWith("<li")) {
      if (depth === 0) itemStart = match.index + match[0].length;
      depth += 1;
    } else if (tag.startsWith("</li")) {
      depth -= 1;
      if (depth === 0 && itemStart >= 0) {
        items.push(ulContent.slice(itemStart, match.index));
        itemStart = -1;
      }
    }
  }
  return items;
}

function parseBulletItem(liHtml, categoryId, groupTitle, idPrefix) {
  const { segments, diffs, text, subject } = parseSegmentsAndDiffs(liHtml, categoryId);
  const nestedMatch = liHtml.match(/<ul\b[^>]*>([\s\S]*)<\/ul>/i);
  const children = [];
  if (nestedMatch) {
    const childLis = extractTopLevelListItems(nestedMatch[1]);
    childLis.forEach((childHtml, idx) => {
      const child = parseBulletItem(childHtml, categoryId, groupTitle, `${idPrefix}-${idx + 1}`);
      if (child.text) children.push(child);
    });
  }

  const impact = classifyPatchNote({ text, diffs, categoryId });
  return {
    id: idPrefix,
    text,
    subject,
    group: groupTitle || null,
    impact,
    segments,
    diffs: diffs.map(({ next, prev }) => ({ next, prev })),
    children,
  };
}

export function parsePoe2dbPatchNotes(html, sourceUrl = "https://poe2db.tw/Version_1.0.0") {
  const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  const title = h1Match ? stripTags(h1Match[1]) : "1.0.0 Content Update";
  const h1Idx = h1Match ? h1Match.index : 0;
  const footerIdx = html.indexOf("<footer", h1Idx);
  const articleHtml = html.slice(h1Idx, footerIdx > 0 ? footerIdx : undefined);

  const rawSections = articleHtml.split(/(?=<h2\b)/i);
  const categories = [];
  let entryCounter = 0;

  for (const sectionHtml of rawSections) {
    const h2Match = sectionHtml.match(/<h2[^>]*>([\s\S]*?)<\/h2>/i);
    if (!h2Match) continue;
    let name = stripTags(h2Match[1]);
    if (name === "Contents") continue;
    if (name === title) name = "Campaign & Full Release";

    const categoryId = slugify(name);
    const items = [];

    // Split by h3 subsections if present
    const subParts = sectionHtml.split(/(?=<h3\b)/i);
    for (const subHtml of subParts) {
      const h3Match = subHtml.match(/<h3[^>]*>([\s\S]*?)<\/h3>/i);
      const groupTitle = h3Match ? stripTags(h3Match[1]) : null;
      const ulMatches = [...subHtml.matchAll(/<ul\b[^>]*>([\s\S]*?)<\/ul>/gi)];
      // Only take top-level <ul> blocks (not nested inside an <li>)
      const bodyWithoutH = subHtml.replace(/<h[23][^>]*>[\s\S]*?<\/h[23]>/gi, "");
      const topUls = [];
      let ulDepth = 0;
      let ulStart = -1;
      const ulTagRegex = /<\/?ul\b[^>]*>/gi;
      let m;
      while ((m = ulTagRegex.exec(bodyWithoutH)) !== null) {
        if (m[0].toLowerCase().startsWith("<ul")) {
          if (ulDepth === 0) ulStart = m.index + m[0].length;
          ulDepth += 1;
        } else {
          ulDepth -= 1;
          if (ulDepth === 0 && ulStart >= 0) {
            topUls.push(bodyWithoutH.slice(ulStart, m.index));
            ulStart = -1;
          }
        }
      }

      for (const ulInner of topUls) {
        const lis = extractTopLevelListItems(ulInner);
        for (const liHtml of lis) {
          entryCounter += 1;
          const entry = parseBulletItem(liHtml, categoryId, groupTitle, `pn-${entryCounter}`);
          if (entry.text) items.push(entry);
        }
      }
      void ulMatches;
    }

    if (items.length > 0) {
      categories.push({ id: categoryId, name, items });
    }
  }

  return {
    version: "1.0.0",
    title,
    sourceUrl,
    disclaimer:
      "Official Path of Exile 2 Version 1.0.0 patch notes sourced via poe2db.tw. Impact tags (Buff / Nerf / Added / Removed / Changed) are automatically qualified from the text and balance diffs.",
    categories,
  };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const inputPath = process.argv[2] || path.join(process.env.TEMP || "", "poe2db-v1.0.0.html");
  const outputPath = process.argv[3] || path.join(root, "data", "patch-notes", "poe2-1.0.0.json");
  const html = fs.readFileSync(inputPath, "utf8");
  const parsed = parsePoe2dbPatchNotes(html);
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, JSON.stringify(parsed, null, 2));

  const totals = { buff: 0, nerf: 0, add: 0, remove: 0, change: 0 };
  for (const cat of parsed.categories) {
    const counts = { buff: 0, nerf: 0, add: 0, remove: 0, change: 0 };
    for (const item of cat.items) {
      counts[item.impact] += 1;
      totals[item.impact] += 1;
    }
    console.log(
      `${cat.name.padEnd(36)} total=${String(cat.items.length).padStart(3)} | ` +
      `+${counts.add}  ↑${counts.buff}  ↓${counts.nerf}  -${counts.remove}  ~${counts.change}`
    );
  }
  console.log("TOTALS:", totals, "Grand total:", Object.values(totals).reduce((a, b) => a + b, 0));
}
