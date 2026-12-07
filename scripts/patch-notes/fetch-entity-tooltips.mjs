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

function cleanText(html) {
  return decodeEntities(
    html
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<[^>]+>/g, ""),
  )
    .replace(/[ \t]+/g, " ")
    .replace(/\n\s+/g, "\n")
    .replace(/\s+\n/g, "\n")
    .trim();
}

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

function extractBalancedDiv(html, startIdx) {
  const tagRe = /<\/?div\b[^>]*>/gi;
  tagRe.lastIndex = startIdx;
  let depth = 0;
  let match;
  while ((match = tagRe.exec(html)) !== null) {
    if (match[0].toLowerCase().startsWith("<div")) depth += 1;
    else {
      depth -= 1;
      if (depth === 0) return html.slice(startIdx, match.index + match[0].length);
    }
  }
  return html.slice(startIdx, startIdx + 6000);
}

function extractClassDivs(block, className) {
  const re = new RegExp(`<div\\s+class="[^"]*\\b${className}\\b[^"]*"[^>]*>`, "gi");
  const results = [];
  let match;
  while ((match = re.exec(block)) !== null) {
    const full = extractBalancedDiv(block, match.index);
    const inner = full.replace(/^<div[^>]*>/i, "").replace(/<\/div>\s*$/i, "");
    const text = cleanText(inner);
    if (text) results.push(text);
  }
  return results;
}

function detectPopupStyle(classList) {
  const lower = classList.toLowerCase();
  if (lower.includes("uniquepopup")) return "unique";
  if (lower.includes("gempopup")) return "gem";
  if (lower.includes("rarepopup")) return "rare";
  if (lower.includes("magicpopup")) return "magic";
  if (lower.includes("currencypopup")) return "currency";
  return "normal";
}

function parsePopupFromHtml(html) {
  const popupMatch = html.match(/<div\s+class="([^"]*\bnewItemPopup\b[^"]*)"[^>]*>/i);
  if (popupMatch) {
    const block = extractBalancedDiv(html, popupMatch.index);
    const style = detectPopupStyle(popupMatch[1]);
    const names = extractClassDivs(block, "itemName");
    const typeLines = extractClassDivs(block, "typeLine");
    const title = names[0] || "";
    const typeLine = typeLines[0] || (names.length > 1 ? names[1] : "");
    const properties = extractClassDivs(block, "property");
    const requirements = extractClassDivs(block, "requirements");
    const descriptions = [
      ...extractClassDivs(block, "secDescrText"),
      ...extractClassDivs(block, "descrText"),
    ];
    const implicits = extractClassDivs(block, "implicitMod");
    const explicits = extractClassDivs(block, "explicitMod");
    const flavour = extractClassDivs(block, "FlavourText")[0] || "";

    // Look for adjacent itemboximage right after the popup
    const afterPopup = html.slice(popupMatch.index + block.length, popupMatch.index + block.length + 1200);
    const boxImgMatch = afterPopup.match(/<img[^>]+src=['"]([^'"]+)['"]/i);
    const image = normalizeImageUrl(boxImgMatch ? boxImgMatch[1] : null);

    if (title || properties.length || explicits.length || descriptions.length) {
      return {
        style,
        title,
        typeLine: typeLine && typeLine !== title ? typeLine : undefined,
        properties: properties.slice(0, 10),
        requirements: requirements.slice(0, 3),
        descriptions: descriptions.slice(0, 4),
        implicits: implicits.slice(0, 6),
        explicits: explicits.slice(0, 12),
        flavour: flavour || undefined,
        image: image || undefined,
      };
    }
  }

  // Fallback for keyword/passive hover popups (usually compact card HTML)
  const cardMatch = html.match(/<div\s+class="[^"]*\bcard\b[^"]*"[^>]*>/i);
  if (cardMatch) {
    const block = extractBalancedDiv(html, cardMatch.index);
    const header = extractClassDivs(block, "card-header")[0] || "";
    const body = extractClassDivs(block, "card-body")[0] || "";
    const imgMatch = block.match(/<img[^>]+src=['"]([^'"]+)['"]/i);
    const image = normalizeImageUrl(imgMatch ? imgMatch[1] : null);
    if (body && body.length < 700) {
      return {
        style: "keyword",
        title: header || undefined,
        descriptions: [body],
        properties: [],
        requirements: [],
        implicits: [],
        explicits: [],
        image: image || undefined,
      };
    }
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

async function resolveTooltip(href, hoverQuery, existingImage) {
  if (hoverQuery) {
    try {
      const res = await fetch(`https://poe2db.tw/us/hover${hoverQuery}`, {
        headers: HEADERS,
        signal: AbortSignal.timeout(8000),
      });
      if (res.ok) {
        const html = await res.text();
        const parsed = parsePopupFromHtml(html);
        if (parsed) {
          if (!parsed.image && existingImage) parsed.image = existingImage;
          return parsed;
        }
      }
    } catch {
      // fall through
    }
  }

  try {
    const res = await fetch(href, {
      headers: HEADERS,
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return null;
    const html = await res.text();
    const parsed = parsePopupFromHtml(html);
    if (parsed) {
      if (!parsed.image && existingImage) parsed.image = existingImage;
      return parsed;
    }
  } catch {
    return null;
  }
  return null;
}

const doc = JSON.parse(fs.readFileSync(jsonPath, "utf8"));
const existingImages = doc.entityImages || {};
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
const entityTooltips = {};
let resolved = 0;

console.log(`Fetching rich PoE2 tooltips for ${list.length} live entities...`);
let index = 0;
await Promise.all(
  Array.from({ length: 14 }, async () => {
    while (index < list.length) {
      const href = list[index++];
      const tip = await resolveTooltip(href, hoverMap.get(href), existingImages[href]);
      if (tip) {
        entityTooltips[href] = tip;
        resolved += 1;
      }
    }
  }),
);

doc.entityTooltips = entityTooltips;
fs.writeFileSync(jsonPath, JSON.stringify(doc, null, 2));
console.log(`Resolved ${resolved} / ${list.length} rich tooltips.`);
console.log("Sample Bluetongue:", JSON.stringify(entityTooltips["https://poe2db.tw/us/Bluetongue"], null, 2));
