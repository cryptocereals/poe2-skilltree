export type ImpactType = "buff" | "nerf" | "add" | "remove" | "change";

export interface PatchNoteSegment {
  type: "text" | "new" | "was";
  text: string;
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

export interface PatchNotesDocument {
  version: string;
  title: string;
  sourceUrl: string;
  disclaimer: string;
  categories: PatchNoteCategory[];
}

export type ImpactCounts = Record<ImpactType, number> & { total: number };
