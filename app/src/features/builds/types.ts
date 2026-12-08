import type { ImpactType } from "../patchNotes/types";

export type BuildVerdict = "new-1.0" | "buffed" | "nerf" | "nerfed" | "removed" | "reworked";
export type BuildVerdictKey = "new-1.0" | "buffed" | "nerfed" | "removed" | "reworked";
export type BuildEra = "all" | "1.0" | "legacy";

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
  era: "1.0" | "legacy";
  className: string;
  ascendancy: string;
  role: string;
  favorites: string;
  url: string;
  skills: string[];
  verdict: BuildVerdictKey;
  verdictReason: string;
  patchImpacts: BuildPatchImpact[];
}

export interface BuildsDocument {
  version: string;
  sourceUrl: string;
  generatedAt: string;
  disclaimer: string;
  builds: Poe2BuildEntry[];
}

export type VerdictCounts = Record<BuildVerdictKey, number> & { total: number };
