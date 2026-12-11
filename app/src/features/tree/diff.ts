import type { ParsedTree, VersionDiff } from "../../types";
import { cleanStat } from "../../lib/text";
import {
  applyClassOverrideDiffs,
  computeNodeDiff,
  DIFF_COLORS,
} from "../sharedTree/nodeDiff.mjs";

const isReal = (name: string) => !!name && !name.startsWith("[DNT");
const sameStats = (left: string[], right: string[]) =>
  left.length === right.length &&
  left.every((stat, index) => cleanStat(stat) === cleanStat(right[index]));

export { DIFF_COLORS };

/**
 * Compare the shared node properties, then account for PoE2's class-specific
 * start-node overrides. PoE1 uses the same semantic engine without adopting
 * PoE2's parsed tree schema.
 */
export function computeDiff(prev: ParsedTree, next: ParsedTree): VersionDiff {
  const result = computeNodeDiff(prev.nodes, next.nodes, {
    isMeaningfulName: isReal,
    statsAreEqual: sameStats,
  });

  applyClassOverrideDiffs(
    result,
    prev.nodes,
    next.nodes,
    prev.classOverrides,
    next.classOverrides,
    { statsAreEqual: sameStats },
  );

  return {
    byKey: result.byKey,
    removed: result.removed,
    moved: result.moved,
    counts: result.counts,
  };
}
