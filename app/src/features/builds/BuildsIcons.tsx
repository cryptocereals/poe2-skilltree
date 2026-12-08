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

export function MappingIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M2 4l4-1.5L10 4l4-1.5v9.5L10 13.5 6 12l-4 1.5V4Z" />
      <path d="M6 2.5V12M10 4v9.5" />
    </svg>
  );
}

export function BossingIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="5.5" />
      <circle cx="8" cy="8" r="2" />
      <path d="M8 1.5v2M8 12.5v2M1.5 8h2M12.5 8h2" />
    </svg>
  );
}

export function EngineIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M9 1.8 4.2 8.5h3.6L7 14.2l4.8-6.7H8.2L9 1.8Z" />
    </svg>
  );
}
