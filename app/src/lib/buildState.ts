import { reach, pathFrom, prunedSet } from "./allocation";
import type { ParsedTree, TreeNode } from "../types";

export const ASC_BUDGET = 8;
export const SWAP_MAX = 25; // max swap passives PER weapon set (Set I and Set II each)
export const SWAP_MAX_MASTER = 100; // cap when Weapon Master (node 8272) is allocated
export const WEAPON_MASTER_KEY = "8272";
const swapCap = (alloc: Map<string, Tag>, ascAlloc: Set<string>) =>
  alloc.has(WEAPON_MASTER_KEY) || ascAlloc.has(WEAPON_MASTER_KEY) ? SWAP_MAX_MASTER : SWAP_MAX;

// Weapon-set tag on an allocated main-tree node: 0 = shared (gold),
// 1 = Set I (red), 2 = Set II (green).
export type Tag = 0 | 1 | 2;

export interface BuildState {
  selectedClass: number | null;
  selectedAsc: string | null;
  mode: Tag; // brush: which layer new allocations belong to
  alloc: Map<string, Tag>; // main-tree allocations -> weapon tag
  ascAlloc: Set<string>;
  variantChoices: Map<string, number>; // node key -> chosen variantEffects[].effect
  baseBudget: number;
}

export const initialBuild: BuildState = {
  selectedClass: null,
  selectedAsc: null,
  mode: 0,
  alloc: new Map(),
  ascAlloc: new Set(),
  variantChoices: new Map(),
  baseBudget: 125,
};

export type BuildAction =
  | { type: "selectClass"; idx: number | null }
  | { type: "selectAsc"; id: string | null }
  | { type: "clickNode"; node: TreeNode; tree: ParsedTree }
  | { type: "selectVariant"; node: TreeNode; effect: number; tree: ParsedTree }
  | { type: "setMode"; mode: Tag }
  | { type: "setBudget"; n: number }
  | { type: "clear" }
  | {
    type: "load";
    selectedClass: number | null;
    selectedAsc: string | null;
    alloc: Map<string, Tag>;
    ascAlloc: Set<string>;
    variantChoices?: Map<string, number>;
  };

const tagCount = (alloc: Map<string, Tag>, tag: Tag) => {
  let n = 0;
  alloc.forEach((t) => t === tag && n++);
  return n;
};

/**
 * Layer-aware connectivity: a node is kept only if it still connects to start
 * within its layer — shared through shared, Set I through shared+Set I, Set II
 * through shared+Set II (so the two sets never route through each other).
 */
function supported(adj: Map<string, string[]>, alloc: Map<string, Tag>, start: string): Map<string, Tag> {
  const tag = (k: string) => alloc.get(k);
  const shared = reach(adj, start, (k) => tag(k) === 0);
  const set1 = reach(adj, start, (k) => shared.has(k) || tag(k) === 1);
  const set2 = reach(adj, start, (k) => shared.has(k) || tag(k) === 2);
  const out = new Map<string, Tag>();
  for (const [k, t] of alloc) {
    if (t === 0 ? shared.has(k) : t === 1 ? set1.has(k) : set2.has(k)) out.set(k, t);
  }
  return out;
}

/**
 * The path that clicking `node` would newly allocate, with the tag it'd get.
 * Returns null when the click wouldn't allocate (already allocated, no class,
 * unreachable, or would exceed a cap). Used for the hover preview and reused
 * by the reducer to stay consistent.
 */
/** Ascendancy points spent — multiple-choice options are free. */
function ascPoints(set: Set<string>, tree: ParsedTree): number {
  let n = 0;
  set.forEach((k) => {
    if (!tree.nodes.get(k)?.mcOption) n++;
  });
  return n;
}

export function previewAllocation(
  tree: ParsedTree,
  st: Pick<BuildState, "selectedClass" | "selectedAsc" | "mode" | "alloc" | "ascAlloc">,
  node: TreeNode
): { keys: string[]; tag: Tag } | null {
  const adj = tree.adjacency;

  if (node.ascendancyId) {
    if (st.selectedAsc !== node.ascendancyId) return null;
    const start = tree.ascStart.get(node.ascendancyId);
    if (!start || node.key === start.key || st.ascAlloc.has(node.key)) return null;
    const sources = new Set<string>([start.key, ...st.ascAlloc]);
    const path = pathFrom(adj, sources, node.key, (k) => tree.nodes.get(k)?.ascendancyId === node.ascendancyId);
    if (!path) return null;
    const addCost = path.reduce((n, k) => n + (tree.nodes.get(k)?.mcOption ? 0 : 1), 0);
    if (ascPoints(st.ascAlloc, tree) + addCost > ASC_BUDGET) return null;
    return { keys: path, tag: 0 };
  }

  const sk = st.selectedClass != null ? tree.classStart.get(st.selectedClass)?.key ?? null : null;
  if (!sk || node.key === sk || st.alloc.has(node.key)) return null;
  const m = st.mode;
  const sources = new Set<string>([sk]);
  st.alloc.forEach((t, k) => {
    if (t === 0 || t === m) sources.add(k);
  });
  const canTraverse = (k: string) => {
    const t = st.alloc.get(k);
    if (t === undefined) return !tree.nodes.get(k)?.ascendancyId;
    return t === 0 || t === m;
  };
  const path = pathFrom(adj, sources, node.key, canTraverse);
  if (!path) return null;
  if (m !== 0 && tagCount(st.alloc, m) + path.length > swapCap(st.alloc, st.ascAlloc)) return null;
  return { keys: path, tag: m };
}

function pruneVariantChoices(
  choices: Map<string, number>,
  alloc: Map<string, Tag>,
  ascAlloc: Set<string>,
): Map<string, number> {
  if (choices.size === 0) return choices;
  let changed = false;
  const next = new Map<string, number>();
  for (const [k, effect] of choices) {
    if (alloc.has(k) || ascAlloc.has(k)) next.set(k, effect);
    else changed = true;
  }
  return changed ? next : choices;
}

export function buildReducer(s: BuildState, a: BuildAction): BuildState {
  switch (a.type) {
    case "selectClass":
      return {
        ...s,
        selectedClass: a.idx,
        selectedAsc: null,
        mode: 0,
        alloc: new Map(),
        ascAlloc: new Set(),
        variantChoices: new Map(),
      };
    case "selectAsc":
      return {
        ...s,
        selectedAsc: a.id,
        ascAlloc: new Set(),
        variantChoices: pruneVariantChoices(s.variantChoices, s.alloc, new Set()),
      };
    case "setMode":
      return { ...s, mode: a.mode };
    case "setBudget":
      return { ...s, baseBudget: a.n };
    case "clear":
      return { ...s, alloc: new Map(), ascAlloc: new Set(), variantChoices: new Map() };
    case "load":
      return {
        ...s,
        selectedClass: a.selectedClass,
        selectedAsc: a.selectedAsc,
        mode: 0,
        alloc: a.alloc,
        ascAlloc: a.ascAlloc,
        variantChoices: a.variantChoices ? new Map(a.variantChoices) : new Map(),
      };
    case "selectVariant": {
      const { node, effect, tree } = a;
      if (!node.variantEffects?.some((v) => v.effect === effect)) return s;

      let nextAscAlloc = s.ascAlloc;
      let nextAlloc = s.alloc;

      if (node.ascendancyId) {
        const ascId = node.ascendancyId;
        if (s.selectedAsc !== ascId) return s;
        if (!s.ascAlloc.has(node.key)) {
          const start = tree.ascStart.get(ascId);
          if (!start || node.key === start.key) return s;
          const sources = new Set<string>([start.key, ...s.ascAlloc]);
          const path = pathFrom(
            tree.adjacency,
            sources,
            node.key,
            (k) => tree.nodes.get(k)?.ascendancyId === ascId,
          );
          if (!path) return s;
          const addCost = path.reduce((n, k) => n + (tree.nodes.get(k)?.mcOption ? 0 : 1), 0);
          if (ascPoints(s.ascAlloc, tree) + addCost > ASC_BUDGET) return s;
          nextAscAlloc = new Set(s.ascAlloc);
          path.forEach((k) => nextAscAlloc.add(k));
        }
      } else {
        if (!s.alloc.has(node.key)) {
          const sk = s.selectedClass != null ? tree.classStart.get(s.selectedClass)?.key ?? null : null;
          if (!sk || node.key === sk) return s;
          const preview = previewAllocation(tree, s, node);
          if (!preview) return s;
          nextAlloc = new Map(s.alloc);
          preview.keys.forEach((k) => nextAlloc.set(k, preview.tag));
        }
      }

      const nextChoices = new Map(s.variantChoices);
      nextChoices.set(node.key, effect);
      return {
        ...s,
        alloc: nextAlloc,
        ascAlloc: nextAscAlloc,
        variantChoices: nextChoices,
      };
    }
    case "clickNode": {
      const { node, tree } = a;
      const adj = tree.adjacency;

      // Ascendancy node → single-layer allocation within selected ascendancy.
      if (node.ascendancyId) {
        const ascId = node.ascendancyId;
        if (s.selectedAsc !== ascId) {
          return {
            ...s,
            selectedAsc: ascId,
            ascAlloc: new Set(),
            variantChoices: pruneVariantChoices(s.variantChoices, s.alloc, new Set()),
          };
        }
        const start = tree.ascStart.get(ascId);
        if (!start || node.key === start.key) return s;
        const cur = s.ascAlloc;
        if (cur.has(node.key)) {
          const next = new Set(cur);
          next.delete(node.key);
          const pruned = prunedSet(adj, next, start.key);
          return {
            ...s,
            ascAlloc: pruned,
            variantChoices: pruneVariantChoices(s.variantChoices, s.alloc, pruned),
          };
        }
        const sources = new Set<string>([start.key, ...cur]);
        const path = pathFrom(adj, sources, node.key, (k) => tree.nodes.get(k)?.ascendancyId === ascId);
        if (!path) return s;
        // multiple-choice options are free; only point-costing nodes hit the budget
        const addCost = path.reduce((n, k) => n + (tree.nodes.get(k)?.mcOption ? 0 : 1), 0);
        if (ascPoints(cur, tree) + addCost > ASC_BUDGET) return s;
        const next = new Set(cur);
        path.forEach((k) => next.add(k));
        // enforce "pick one" per multiple-choice group for any option just added
        for (const k of path) {
          const n = tree.nodes.get(k);
          if (!n?.mcOption || !n.mcParent) continue;
          for (const other of [...next]) {
            const on = tree.nodes.get(other);
            if (other !== k && on?.mcOption && on.mcParent === n.mcParent) next.delete(other);
          }
        }
        return { ...s, ascAlloc: next };
      }

      // Main-tree node.
      const sk = s.selectedClass != null ? tree.classStart.get(s.selectedClass)?.key ?? null : null;
      if (!sk || node.key === sk) return s;

      if (s.alloc.has(node.key)) {
        const next = new Map(s.alloc);
        next.delete(node.key);
        return { ...s, alloc: supported(adj, next, sk) };
      }

      const m = s.mode;
      // frontier you may extend from: start + shared, plus same-set nodes
      const sources = new Set<string>([sk]);
      s.alloc.forEach((t, k) => {
        if (t === 0 || t === m) sources.add(k);
      });
      // traversal: unallocated main nodes, shared connectors, and same-set nodes
      const canTraverse = (k: string) => {
        const t = s.alloc.get(k);
        if (t === undefined) return !tree.nodes.get(k)?.ascendancyId;
        return t === 0 || t === m;
      };
      const path = pathFrom(adj, sources, node.key, canTraverse);
      if (!path) return s;
      if (m !== 0 && tagCount(s.alloc, m) + path.length > swapCap(s.alloc, s.ascAlloc)) return s;
      const next = new Map(s.alloc);
      path.forEach((k) => next.set(k, m));
      return { ...s, alloc: next };
    }
    default:
      return s;
  }
}
