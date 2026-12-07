import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..", "..");
const jsonPath = path.join(root, "data", "patch-notes", "poe2-1.0.0.json");

const HEADERS = {
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
  Referer: "https://poe2db.tw/",
};

function resolvePoe2dbHref(rawHref) {
  if (!rawHref || rawHref.startsWith("#")) return null;
  if (/^https?:\/\//i.test(rawHref)) return rawHref;
  if (rawHref.startsWith("/")) return `https://poe2db.tw${rawHref}`;
  return `https://poe2db.tw/us/${rawHref}`;
}

function isUsefulImage(url) {
  if (!url) return false;
  const lower = url.toLowerCase();
  if (
    lower.includes("favicon")
    || lower.includes("logo")
    || lower.includes("minimap/player")
    || lower.includes("endgamemap1.webp")
  ) {
    return false;
  }
  return /\.(?:webp|png|jpg|jpeg)(?:\?|$)/i.test(url);
}

function normalizeImageUrl(url) {
  if (!isUsefulImage(url)) return null;
  if (/^https?:\/\//i.test(url)) return url;
  if (url.startsWith("Art/")) {
    return `https://cdn.poe2db.tw/image/${url.replace(/\.png$/i, ".webp")}`;
  }
  return null;
}

async function fetchHoverMap() {
  const res = await fetch("https://poe2db.tw/Version_1.0.0", { headers: HEADERS });
  if (!res.ok) return new Map();
  const html = await res.text();
  const map = new Map();
  for (const m of html.matchAll(/<a\b([^>]*)>/gi)) {
    const attrs = m[1];
    const hrefMatch = attrs.match(/href=['"]([^'"]+)['"]/i);
    const hoverMatch = attrs.match(/data-hover=['"]([^'"]+)['"]/i);
    if (!hrefMatch || !hoverMatch) continue;
    const href = resolvePoe2dbHref(hrefMatch[1]);
    if (href && !map.has(href)) map.set(href, hoverMatch[1]);
  }
  return map;
}

async function resolveImageForEntity(href, hoverQuery) {
  // 1. Try lightweight hover endpoint first when available
  if (hoverQuery) {
    try {
      const res = await fetch(`https://poe2db.tw/us/hover${hoverQuery}`, {
        headers: HEADERS,
        signal: AbortSignal.timeout(8000),
      });
      if (res.ok) {
        const html = await res.text();
        const imgs = [...html.matchAll(/<img[^>]+src=['"]([^'"]+)['"]/gi)]
          .map((m) => m[1])
          .filter(isUsefulImage);
        if (imgs.length > 0) return imgs[0];
      }
    } catch {
      // fall through to page og:image
    }
  }

  // 2. Fall back to page og:image (great for 1.0.0 preview art, uniques, skills)
  try {
    const res = await fetch(href, {
      headers: HEADERS,
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return null;
    const html = await res.text();
    const og =
      html.match(/<meta[^>]+property=['"]og:image['"][^>]+content=['"]([^'"]+)['"]/i)
      || html.match(/<meta[^>]+content=['"]([^'"]+)['"][^>]+property=['"]og:image['"]/i);
    if (og && isUsefulImage(og[1])) return og[1];

    // Or first item/gem/skill icon inside the main card
    const cardImg = html.match(/https:\/\/cdn\.poe2db\.tw\/image\/(?:1\.0\.0|Art\/2DItems|art\/2dart\/skillicons|Art\/2DArt\/SkillIcons)\/[^"'\s>]+/i);
    if (cardImg && isUsefulImage(cardImg[0])) return cardImg[0];
  } catch {
    return null;
  }
  return null;
}

async function runPool(items, concurrency, worker) {
  let index = 0;
  const workers = Array.from({ length: concurrency }, async () => {
    while (index < items.length) {
      const current = index;
      index += 1;
      await worker(items[current], current);
    }
  });
  await Promise.all(workers);
}

const doc = JSON.parse(fs.readFileSync(jsonPath, "utf8"));
const hrefs = new Set();
function collect(items) {
  for (const item of items) {
    for (const seg of item.segments || []) {
      if (seg.type === "link" && seg.href) hrefs.add(seg.href);
    }
    collect(item.children || []);
  }
}
for (const cat of doc.categories) collect(cat.items);

const hoverMap = await fetchHoverMap();
const list = [...hrefs];
const entityImages = {};
let resolved = 0;

console.log(`Resolving images for ${list.length} entities (${hoverMap.size} have data-hover)...`);

await runPool(list, 14, async (href) => {
  const raw = await resolveImageForEntity(href, hoverMap.get(href));
  const img = normalizeImageUrl(raw);
  if (img) {
    entityImages[href] = img;
    resolved += 1;
  }
});

doc.entityImages = entityImages;
fs.writeFileSync(jsonPath, JSON.stringify(doc, null, 2));
console.log(`Resolved ${resolved} / ${list.length} entity images.`);
