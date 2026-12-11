import { memo, useMemo } from "react";
import { aggregateTreeStats } from "../features/sharedTree/stats/aggregateTreeStats.mjs";
import TreeStatsPanel from "../features/sharedTree/components/TreeStatsPanel";
import type { ParsedTree } from "../types";
import type { Tag } from "../lib/buildState";

interface Props {
  tree: ParsedTree;
  alloc: Map<string, Tag>;
  ascAlloc: Set<string>;
  variantChoices: Map<string, number>;
  selectedClass: number | null;
}

function StatsPanelInner({ tree, alloc, ascAlloc, variantChoices, selectedClass }: Props) {
  const effectiveOverrides = useMemo(() => {
    const base = selectedClass == null ? null : tree.classOverrides.get(selectedClass) ?? null;
    if (variantChoices.size === 0) return base;
    const merged = new Map(base ? base.entries() : []);
    for (const [nodeKey, effect] of variantChoices) {
      const node = tree.nodes.get(nodeKey);
      const chosen = node?.variantEffects?.find((v) => v.effect === effect);
      if (node && chosen) {
        merged.set(nodeKey, {
          name: chosen.label || node.name,
          stats: chosen.stats,
          icon: node.icon,
        });
      }
    }
    return merged;
  }, [tree, selectedClass, variantChoices]);

  const rows = useMemo(
    () =>
      aggregateTreeStats(
        tree.nodes,
        [...alloc.keys(), ...ascAlloc],
        effectiveOverrides,
      ),
    [tree, alloc, ascAlloc, effectiveOverrides],
  );

  return (
    <TreeStatsPanel
      rows={rows}
      totalNodes={alloc.size + ascAlloc.size}
    />
  );
}

export default memo(StatsPanelInner);
