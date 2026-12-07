export type ImpactType = "buff" | "nerf" | "add" | "remove" | "change";

export type EntityLinkKind =
  | "unique"
  | "gem-red"
  | "gem-green"
  | "gem-blue"
  | "gem"
  | "passive"
  | "class"
  | "item"
  | "keyword"
  | "world";

export interface PatchNoteSegment {
  type: "text" | "new" | "was" | "link";
  text: string;
  href?: string;
  kind?: EntityLinkKind;
}

export interface PatchNoteDiff {
  next: string;
  prev: string;
}

export interface PatchNoteItem {
  id: string;
  text: string;
  subject: string | null;
  group: string | null;
  impact: ImpactType;
  segments: PatchNoteSegment[];
  diffs: PatchNoteDiff[];
  children: PatchNoteItem[];
}

export interface PatchNoteCategory {
  id: string;
  name: string;
  items: PatchNoteItem[];
}

export type TooltipStyle = "unique" | "gem" | "rare" | "magic" | "currency" | "keyword" | "normal";

export interface EntityTooltip {
  style: TooltipStyle;
  title?: string;
  typeLine?: string;
  properties?: string[];
  requirements?: string[];
  descriptions?: string[];
  implicits?: string[];
  explicits?: string[];
  flavour?: string;
  image?: string;
}

export interface PatchNotesDocument {
  version: string;
  title: string;
  sourceUrl: string;
  disclaimer: string;
  categories: PatchNoteCategory[];
  entityImages?: Record<string, string>;
  entityTooltips?: Record<string, EntityTooltip>;
}

export type ImpactCounts = Record<ImpactType, number> & { total: number };
