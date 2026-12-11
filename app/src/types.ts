// Shapes mirrored from the exported data.json (only the fields we use).

export interface RawNodeConnection {
  to: number | string;
  orbit?: number;
  orbitX?: number;
  orbitY?: number;
}

export interface RawVariantEffect {
  effect: number;
  name?: string;
  stats?: string[];
  grantedSkill?: {
    baseType?: string;
    typeLine?: string;
  };
}

export interface VariantEffect {
  effect: number;
  label?: string;
  stats: string[];
}

export interface RawNode {
  id?: string;
  skill?: number;
  name?: string;
  icon?: string;
  isNotable?: boolean;
  isKeystone?: boolean;
  isMastery?: boolean;
  isJewelSocket?: boolean;
  isAscendancyStart?: boolean;
  isMultipleChoiceOption?: boolean;
  multipleChoiceParent?: number | string;
  isMultipleChoiceVariant?: boolean;
  variantEffects?: RawVariantEffect[];
  ascendancyId?: string;
  classStartIndex?: number[];
  stats?: string[];
  flavourText?: string[];
  group?: number | string;
  orbit?: number;
  orbitIndex?: number;
  x?: number;
  y?: number;
  in?: string[];
  out?: string[];
  connections?: RawNodeConnection[];
  edges?: number[];
  grantedStrength?: number;
  grantedDexterity?: number;
  grantedIntelligence?: number;
  grantedPassivePoints?: number;
  unlockConstraint?: { nodes: number[] };
}

export interface RawGroup {
  x: number;
  y: number;
  orbits: number[];
  nodes: string[];
}

export interface RawEdge {
  from: number | string;
  to: number | string;
  orbit?: number;
  orbitX?: number;
  orbitY?: number;
}

export interface Ascendancy {
  id: string;
  name: string;
  image?: string;
  flavourText?: string;
}

export interface SkillOverride {
  id?: string;
  skill?: number;
  name: string;
  icon?: string;
  stats?: string[];
}

export interface ClassInfo {
  name: string;
  base_str: number;
  base_dex: number;
  base_int: number;
  image?: string;
  ascendancies: Ascendancy[];
  // Maps a shared start-area node id -> a skillOverrides id giving this class
  // its own variant of that node (e.g. Huntress turns a Projectile Damage
  // node into Attack Damage).
  overridePairs?: Record<string, number>;
}

export interface NodeOverride {
  name: string;
  stats: string[];
  icon?: string;
}

export interface RawData {
  tree: string;
  classes: ClassInfo[];
  groups: Record<string, RawGroup>;
  nodes: Record<string, RawNode>;
  edges?: RawEdge[];
  jewelSlots: (number | string)[];
  skillOverrides?: Record<string, SkillOverride | SkillOverride[]>;
  min_x: number;
  min_y: number;
  max_x: number;
  max_y: number;
}

export type NodeKind =
  | "keystone"
  | "notable"
  | "mastery"
  | "jewel"
  | "ascNotable"
  | "ascNormal"
  | "ascStart"
  | "small";

export interface TreeNode {
  key: string; // numeric skill id (dict key)
  id?: string;
  name: string;
  icon?: string;
  kind: NodeKind;
  ascendancyId?: string;
  classStartIndex?: number[];
  stats: string[];
  flavourText: string[];
  group?: number | string;
  orbit: number;
  x: number;
  y: number;
  grantedPassivePoints?: number;
  // ascendancy "pick one" sub-node: free (no point cost), mutually exclusive
  mcOption?: boolean;
  mcParent?: string;
  // 1.0 multi-choice variant list on a single node (e.g. Master at Arms, Pathfinder)
  variantEffects?: VariantEffect[];
  // node is hidden until all listed node keys are allocated
  unlockConstraint?: string[];
}

export interface TreeEdge {
  fromKey: string;
  toKey: string;
  fx: number;
  fy: number;
  tx: number;
  ty: number;
  arc?: { cx: number; cy: number; r: number; a0: number; a1: number; ccw: boolean };
  hidden?: boolean; // spokes from an ascendancy start — not rendered
  asc?: string; // intra-ascendancy edge (for the centered-ascendancy offset)
}

// Themed art drawn behind an ascendancy's node cluster (one per ascendancy).
export interface AscBackground {
  ascId: string;
  cls: string; // lowercase class name → key into AtlasSet.backgrounds
  frame: string; // sprite-atlas frame key, e.g. "classWitch:Class0"
  cx: number; // cluster bounding-box centre (world units)
  cy: number;
}

export interface ParsedTree {
  version: string;
  nodes: Map<string, TreeNode>;
  nodeList: TreeNode[];
  edges: TreeEdge[];
  classes: ClassInfo[];
  bounds: { minX: number; minY: number; maxX: number; maxY: number };
  // per-ascendancy background art (positioned over the node cluster)
  ascBackgrounds: AscBackground[];
  // skillId of the start node for each class index
  classStart: Map<number, TreeNode>;
  // first start node per ascendancyId
  ascStart: Map<string, TreeNode>;
  // bounding box of all nodes per ascendancyId
  ascBox: Map<string, { minX: number; minY: number; maxX: number; maxY: number }>;
  // per class index: node key -> class-specific override of that node
  classOverrides: Map<number, Map<string, NodeOverride>>;
  // undirected connectivity for pathfinding (node key -> neighbour keys)
  adjacency: Map<string, string[]>;
}

export type DiffStatus = "added" | "removed" | "stats" | "renamed" | "moved";

export interface DiffEntry {
  status: DiffStatus;
  oldName?: string;
  newName?: string;
  oldStats?: string[];
  newStats?: string[];
  // present for removed nodes (taken from the comparison tree for ghost rendering)
  ghost?: { x: number; y: number; name: string; kind: NodeKind };
}

// A node present in both compared versions whose position changed.
export interface MovedEntry {
  key: string;
  name: string;
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
}

export interface VersionDiff {
  byKey: Map<string, DiffEntry>;
  removed: DiffEntry[];
  moved: MovedEntry[];
  counts: { added: number; removed: number; stats: number; renamed: number; moved: number };
}
