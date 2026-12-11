const NUMBER_PATTERN = /[+-]?\d+(?:\.\d+)?/g;
const SIGNED_NUMBER_PATTERN = /([+-]?)(\d+(?:\.\d+)?)/g;
const SMALL_PASSIVE_EFFECT_RE = /^([+-]?\d+(?:\.\d+)?)% increased effect of Small Passive Skills$/i;

function stripMarkup(text) {
  return text
    .replace(/\[(?:[^\[\]|]*\|)?([^\[\]]*)\]/g, "$1")
    .replace(/<[a-zA-Z]+>\{([^}]*)\}/g, "$1");
}

function toTemplate(text) {
  return text.replace(NUMBER_PATTERN, "#");
}

function firstNumber(text) {
  const match = text.match(NUMBER_PATTERN);
  return match ? Number.parseFloat(match[0]) : null;
}

/**
 * Sum any allocated "% increased effect of Small Passive Skills" bonuses
 * (e.g. Titan's Hulking Form granting +50%).
 */
export function getSmallPassiveEffectBonus(nodes, keys, overrides = null) {
  let bonus = 0;
  for (const key of keys) {
    const node = nodes.get(key);
    if (!node) continue;
    const stats = overrides?.get(key)?.stats ?? node.stats ?? [];
    for (const raw of stats) {
      const cleaned = stripMarkup(raw).trim();
      const match = SMALL_PASSIVE_EFFECT_RE.exec(cleaned);
      if (match) bonus += Number.parseFloat(match[1]);
    }
  }
  return bonus;
}

/**
 * Scale numeric values inside a passive stat string by `multiplier`.
 * Matches PoE 2's integer truncation toward zero for whole numbers while
 * preserving decimal precision for fractional stats (e.g. 0.2% → 0.3%).
 */
export function scaleStatText(raw, multiplier) {
  if (!Number.isFinite(multiplier) || multiplier === 1) return raw;
  return raw.replace(SIGNED_NUMBER_PATTERN, (_match, sign, digits) => {
    const num = Number.parseFloat(digits);
    const scaled = digits.includes(".")
      ? Number((num * multiplier).toFixed(2))
      : Math.trunc(num * multiplier);
    return `${sign}${scaled}`;
  });
}

/** Sum numeric passive stats for the supplied allocated node keys. */
export function aggregateTreeStats(nodes, keys, overrides = null) {
  const keyList = Array.isArray(keys) ? keys : [...keys];
  const smallBonus = getSmallPassiveEffectBonus(nodes, keyList, overrides);
  const smallMultiplier = 1 + smallBonus / 100;

  const totals = new Map();
  for (const key of keyList) {
    const node = nodes.get(key);
    if (!node) continue;
    const stats = overrides?.get(key)?.stats ?? node.stats ?? [];
    const scaleSmall = smallMultiplier !== 1 && node.kind === "small";
    for (const rawStat of stats) {
      const raw = scaleSmall ? scaleStatText(rawStat, smallMultiplier) : rawStat;
      const value = firstNumber(raw);
      if (value === null) continue;

      const template = toTemplate(raw);
      const existing = totals.get(template);
      if (existing) {
        existing.total += value;
        existing.count += 1;
      } else {
        totals.set(template, {
          total: value,
          count: 1,
          isPct: raw.includes("%"),
        });
      }
    }
  }

  return [...totals.entries()]
    .map(([template, value]) => ({ template, ...value }))
    .filter((row) => row.total !== 0);
}
