import type { BuildVerdictKey } from "./types";

export const VERDICT_META: Record<
  BuildVerdictKey,
  { label: string; shortLabel: string; description: string }
> = {
  "new-1.0": {
    label: "1.0 Ready",
    shortLabel: "1.0",
    description: "Built or updated directly for PoE 2 Version 1.0.0",
  },
  buffed: {
    label: "Buffed",
    shortLabel: "Buffed",
    description: "Net buffed by 1.0.0 balance changes & new supports",
  },
  nerfed: {
    label: "Nerfed",
    shortLabel: "Nerfed",
    description: "Key skill, ascendancy, or mechanic nerfed in 1.0.0",
  },
  removed: {
    label: "Broken / Removed",
    shortLabel: "Removed",
    description: "Core mechanic, passive, or item effect removed in 1.0.0",
  },
  reworked: {
    label: "Reworked",
    shortLabel: "Reworked",
    description: "Mixed buffs & nerfs or major mechanical rework in 1.0.0",
  },
  theorycraft: {
    label: "Theorycraft",
    shortLabel: "Theory",
    description: "Original 1.0.0 build crafted around unused uniques, skills, supports & ascendancies",
  },
};

export function VerdictIcon({ verdict }: { verdict: BuildVerdictKey }) {
  switch (verdict) {
    case "new-1.0":
      return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M8 2.5v11M2.5 8h11" />
        </svg>
      );
    case "buffed":
      return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M8 13V3m0 0-4 4m4-4 4 4" />
        </svg>
      );
    case "nerfed":
      return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M8 3v10m0 0-4-4m4 4 4-4" />
        </svg>
      );
    case "removed":
      return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="m4 4 8 8m0-8-8 8" />
        </svg>
      );
    case "reworked":
      return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M3 6h10m0 0-2.5-2.5M13 10H3m0 0 2.5 2.5" />
        </svg>
      );
    case "theorycraft":
      return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M8 2l1.4 3.6L13 7l-3.6 1.4L8 12l-1.4-3.6L3 7l3.6-1.4L8 2Z" />
        </svg>
      );
  }
}
