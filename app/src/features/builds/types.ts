import type { EntityLinkKind, EntityTooltip, ImpactType } from "../patchNotes/types";

export interface BuildEntityInfo {
  href: string;
  kind: EntityLinkKind;
  image?: string;
  tooltip?: EntityTooltip;
}

export type BuildVerdictKey = "new-1.0" | "buffed" | "nerfed" | "removed" | "reworked" | "theorycraft";
export type BuildEra = "all" | "1.0" | "legacy" | "theorycraft";

export interface BuildPatchImpact {
  id: string;
  category: string;
  impact: ImpactType;
  text: string;
}

export interface Poe2BuildEntry {
  id: string;
  title: string;
  author: string;
  updated: string;
  patch: string;
  era: "1.0" | "legacy" | "theorycraft";
  className: string;
  ascendancy: string;
  role: string;
  favorites: string;
  url?: string;
  skills: string[];
  verdict: BuildVerdictKey;
  verdictReason: string;
  engineLoop?: string;
  mappingPlaystyle?: string;
  bossingPlaystyle?: string;
  improvements?: string[];
  patchImpacts: BuildPatchImpact[];
}

export interface BuildsDocument {
  version: string;
  sourceUrl: string;
  generatedAt: string;
  disclaimer: string;
  entities?: Record<string, BuildEntityInfo>;
  builds: Poe2BuildEntry[];
}

export type VerdictCounts = Record<BuildVerdictKey, number> & { total: number };
