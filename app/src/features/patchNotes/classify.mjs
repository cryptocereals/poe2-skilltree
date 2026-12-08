export const IMPACT_TYPES = Object.freeze([
  "buff",
  "nerf",
  "add",
  "remove",
  "change",
]);

const ADD_ONLY_CATEGORIES = new Set([
  "campaign-full-release",
  "the-complete-six-act-campaign",
  "conquerors-of-wraeclast-league",
  "new-platforms-and-languages",
]);

const INVERTED_METRIC_PATTERNS = [
  /\bcost\s+multiplier\b/i,
  /\b(?:mana|life|spirit|rage|glory|energy)\s+cost\b/i,
  /\brequire(?:s|d)?\s+(?:up\s+to\s+)?\d/i,
  /\blevel\s+requirement\b/i,
  /\bcooldown(?:\s+time)?\b/i,
  /\breload\s+time\b/i,
  /\b(?:attack|cast|activation|detonation|fuse|arming|delay)\s+time\b/i,
  /\bdelay\s+of\b/i,
  /\bpenalt(?:y|ies)\b/i,
  /\bless\s+(?:damage|critical|attack|cast|movement|area|duration|effect|armour|evasion|life|mana|energy|spirit)/i,
  /\breduced\s+(?:damage|critical|attack|cast|movement|area|duration|effect|chance|rarity|quantity|life|mana|energy|recovery|regeneration|recharge)/i,
  /\btake\s+\d+%?\s+of\s+damage\s+from\b/i,
  /\bmore\s+damage\s+taken\b/i,
  /\bincreased\s+damage\s+taken\b/i,
  /\battribute\s+requirements?\b/i,
  /\breserv(?:e|es|ation)\b/i,
  /\b(?:every|per)\s+\d+(?:\.\d+)?\s+seconds?\b/i,
  /\bslower\b/i,
  /\bdrains?\b/i,
  /\blose(?:s)?\s+(?:additional\s+)?life\b/i,
];

const POSITIVE_METRIC_PATTERNS = [
  /\b(?:more|increased)\s+(?:damage|physical|fire|cold|lightning|chaos|elemental|attack|spell|minion|melee|projectile|area|bleeding|poison|ignite|ailment|critical|hit|dot)/i,
  /\bdeals?\s+\d/i,
  /\bdamage\s+(?:effectiveness|scaling|multiplier|bonus)\b/i,
  /\b(?:increased|more)\s+(?:attack|cast|movement|skill|action|reload)\s+speed\b/i,
  /\b(?:increased|more)\s+(?:cost\s+efficiency|cooldown\s+recovery|area\s+of\s+effect|duration|magnitude|rarity|quantity|life|mana|energy\s+shield|armour|evasion|block|ward|spirit|glory|range)/i,
  /\b(?:base\s+)?(?:duration|radius|range|critical\s+hit\s+chance|maximum\s+number|passive\s+points?|charm\s+slots?|stacks?|charges?|projectiles?|targets?|chains?|splits?|strikes?)\b/i,
  /\bchance\s+to\s+(?:poison|bleed|ignite|shock|freeze|chill|electrocute|impale|blind|pin|stun|crit|trigger|corrupt|drop|grant|gain|hit|block|avoid)/i,
  /\b(?:grants?|gives?|gains?|restores?|recovers?|regenerates?)\b/i,
  /\btake\s+\d+%?\s+(?:increased|more)\s+(?:physical|fire|cold|lightning|chaos|elemental|hit|attack|spell)?\s*damage\b/i,
  /\breduced\s+(?:mana|life|spirit)?\s*cost\b/i,
  /\breduced\s+(?:enemy|target|monster)\b/i,
  /\benemies\s+affected\b.*\breduced\b/i,
];

function extractNumericMidpoint(text) {
  if (!text) return null;
  const cleaned = text.replace(/,/g, "");
  const rangeMatch = cleaned.match(/(-?\d+(?:\.\d+)?)\s*(?:–|—|-|\bto\b)\s*(-?\d+(?:\.\d+)?)/i);
  if (rangeMatch) {
    const a = Number(rangeMatch[1]);
    const b = Number(rangeMatch[2]);
    if (Number.isFinite(a) && Number.isFinite(b)) return (a + b) / 2;
  }
  const singleMatch = cleaned.match(/-?\d+(?:\.\d+)?/);
  if (singleMatch) {
    const n = Number(singleMatch[0]);
    if (Number.isFinite(n)) return n;
  }
  return null;
}

function isInvertedContext(contextText, categoryId) {
  if (/\b(?:target|enemies|monsters?)\s+(?:to\s+)?take\b/i.test(contextText)) {
    return false;
  }
  if (/\benemies\s+affected\b.*\breduced\s+life\s+regeneration\b/i.test(contextText)) {
    return false;
  }
  if (categoryId === "monster-changes" && /\bwhen\s+tamed\b/i.test(contextText)) {
    return false;
  }
  for (const pattern of INVERTED_METRIC_PATTERNS) {
    if (pattern.test(contextText)) return true;
  }
  return false;
}

function scoreNumericDiffs(text, diffs, categoryId) {
  let buffScore = 0;
  let nerfScore = 0;

  for (const diff of diffs) {
    const nextVal = extractNumericMidpoint(diff.next);
    const prevVal = extractNumericMidpoint(diff.prev);
    if (nextVal === null || prevVal === null || nextVal === prevVal) continue;

    const context = diff.context || text;
    const inverted = isInvertedContext(context, categoryId);
    const increased = nextVal > prevVal;

    if (inverted ? !increased : increased) {
      buffScore += 1;
    } else {
      nerfScore += 1;
    }
  }

  return { buffScore, nerfScore };
}

/**
 * Qualify a patch note entry into:
 *   "add" | "remove" | "buff" | "nerf" | "change"
 */
export function classifyPatchNote({ text, diffs = [], categoryId = "" }) {
  const t = (text || "").trim();

  if (categoryId === "bug-fixes" || /^fixed\s+(?:a\s+bug|an\s+issue|several)/i.test(t)) {
    return "change";
  }

  if (
    /\bthis\s+is\s+a\s+text-only\s+change\b/i.test(t)
    || (/\bhas\s+been\s+renamed\s+to\b/i.test(t) && diffs.length === 0)
  ) {
    return "change";
  }

  if (ADD_ONLY_CATEGORIES.has(categoryId)) {
    return "add";
  }

  if (
    /\bcan\s+no\s+longer\s+be\s+obtained\b/i.test(t)
    || /\b(?:has|have)\s+been\s+removed\b/i.test(t)
    || /\b(?:has|have)\s+been\s+retired\b/i.test(t)
    || /^removed\s+/i.test(t)
    || /\bremoved\s+(?:the\s+)?(?:following|from|all)\b/i.test(t)
    || /\bno\s+longer\s+(?:appear|drop|exist|spawn)\b/i.test(t)
    || /\bcharacter\s+creation\s+will\s+be\s+closed\b/i.test(t)
  ) {
    if (/\bpenalt(?:y|ies)\s+(?:have\s+been\s+|had\s+their\s+.*)?removed\b/i.test(t)) {
      return "buff";
    }
    if (/\bremoved\s+the\s+.*(?:penalty|restriction|limit|cooldown)\b/i.test(t)) {
      return "buff";
    }
    if (/\btotal\s+attack\s+time\s+has\s+been\s+removed\b/i.test(t)) {
      return "buff";
    }
    return "remove";
  }

  if (
    /^added\s+/i.test(t)
    || /^new\s+(?:unique\s+item|ascendancy|.*skill|.*support\s+gem|passive|keystone|base\s+type|socketable|currency|omen|rune|charm)/i.test(t)
    || /\bthe\s+full\s+release\s+adds\b/i.test(t)
    || /\bintroduces\s+a\s+new\b/i.test(t)
    || (categoryId === "new-content-and-features" && !/\bclosed\b/i.test(t))
  ) {
    return "add";
  }

  const { buffScore, nerfScore } = scoreNumericDiffs(t, diffs, categoryId);

  let textBuff = 0;
  let textNerf = 0;

  if (
    /\bhave\s+all\s+been\s+buffed\b/i.test(t)
    || /\bhas\s+been\s+buffed\b/i.test(t)
    || /\bnow\s+also\s+(?:grants?|gives?|causes?|increases?|applies?|deals?|hits?|triggers?|reloads?|recovers?|restores?)\b/i.test(t)
    || /\bis\s+now\s+easier\s+to\b/i.test(t)
    || /\bcan\s+now\s+(?:hit|support|be\s+used|trigger|crit|apply|store|summon|stack)\b/i.test(t)
    || /\b(?:generally\s+)?faster\b/i.test(t)
    || /\battack\s+speed\s+penalties\s+removed\b/i.test(t)
    || /\bno\s+longer\s+(?:share\s+a\s+global\s+limit|have\s+a\s+cooldown|require|consume|prevent|reduce|penalise|penalize)\b/i.test(t)
    || /\bnow\s+drops\s+an?\b/i.test(t)
    || /\bincreased\s+(?:the\s+)?(?:damage|radius|area|duration|chance|speed|life|mana|armour|evasion|range|maximum)\b/i.test(t)
    || /\breduced\s+(?:the\s+)?(?:mana\s+cost|cost|cooldown|reload\s+time|delay|reservation|penalty)\b/i.test(t)
  ) {
    textBuff += 1;
  }

  if (
    /\bhave\s+all\s+been\s+nerfed\b/i.test(t)
    || /\bhas\s+been\s+nerfed\b/i.test(t)
    || /\breduced\s+(?:the\s+)?(?:chance|number|amount|damage|duration|radius|area|range|effectiveness|bonus|magnitude|scaling|speed|life|mana|energy\s+shield|armour|evasion|rarity|quantity|limit|maximum)\b/i.test(t)
    || /\breduce\s+the\s+number\b/i.test(t)
    || /\b(?:one\s+third|half|quarter)\s+of\s+its\s+previous\s+value\b/i.test(t)
    || /\bcan\s+now\s+be\s+failed\b/i.test(t)
    || /\bno\s+longer\s+(?:grants?|gives?|increases?|affected\s+by|has\s+additional|causes?|allows?|applies?|blinds?|detonate|create\s+multiple|be\s+socketed)\b/i.test(t)
    || /\bcan\s+no\s+longer\s+(?:roll|be\s+socketed|create|grant|trigger|support|apply|stack|hit|crit)\b/i.test(t)
    || /\bnow\s+have\s+a\s+chance\s+to\s+drop\s+was\s+100%/i.test(t)
    || /\bcan\s+now\s+only\s+be\s+used\s+on\b/i.test(t)
    || /\bnow\s+also\s+causes\s+.*reduced\s+chance\b/i.test(t)
    || /\bincreased\s+(?:the\s+)?(?:mana\s+cost|cost(?!\s+efficiency)|cooldown|reload\s+time|delay|reservation|penalty)\b/i.test(t)
  ) {
    textNerf += 1;
  }

  if (
    /\bno\s+longer\s+grant(?:s)?\b/i.test(t)
    && !/\binstead\b/i.test(t)
    && !/\breplacement\b/i.test(t)
    && diffs.length === 0
    && textBuff === 0
  ) {
    return "remove";
  }

  const totalBuff = buffScore * 2 + textBuff;
  const totalNerf = nerfScore * 2 + textNerf;

  if (totalBuff > totalNerf) return "buff";
  if (totalNerf > totalBuff) return "nerf";
  if (totalBuff > 0 && totalNerf > 0) return "change";

  if (diffs.length === 0 && POSITIVE_METRIC_PATTERNS.some((p) => p.test(t))) {
    if (/\bnow\s+(?:grants?|gives?|gains?)\b/i.test(t) && !/\bwas\b/i.test(t)) {
      return "buff";
    }
  }

  return "change";
}
