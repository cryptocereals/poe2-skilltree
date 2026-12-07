import type { ImpactType } from "./types";

export const IMPACT_META: Record<
  ImpactType,
  { label: string; shortLabel: string; description: string }
> = {
  buff: { label: "Buffs", shortLabel: "Buff", description: "Positive balance changes" },
  nerf: { label: "Nerfs", shortLabel: "Nerf", description: "Negative balance changes" },
  add: { label: "Added", shortLabel: "Add", description: "New content & additions" },
  remove: { label: "Removed", shortLabel: "Rem", description: "Removed items, skills or mechanics" },
  change: { label: "Changed", shortLabel: "Chg", description: "Reworks, neutral tweaks & fixes" },
};

export const IMPACT_ORDER: readonly ImpactType[] = ["buff", "nerf", "add", "remove", "change"];

export function ImpactIcon({ impact }: { impact: ImpactType }) {
  switch (impact) {
    case "buff":
      return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M8 13V3m0 0-4 4m4-4 4 4" />
        </svg>
      );
    case "nerf":
      return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M8 3v10m0 0-4-4m4 4 4-4" />
        </svg>
      );
    case "add":
      return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M8 3v10M3 8h10" />
        </svg>
      );
    case "remove":
      return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M3 8h10" />
        </svg>
      );
    case "change":
      return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M3 6h10m0 0-2.5-2.5M13 10H3m0 0 2.5 2.5" />
        </svg>
      );
  }
}

export function SearchIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="9" cy="9" r="5.5" />
      <path d="m13.2 13.2 3.3 3.3" />
    </svg>
  );
}

export function ExternalLinkIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M6.5 3.5H4a1.5 1.5 0 0 0-1.5 1.5v7A1.5 1.5 0 0 0 4 13.5h7a1.5 1.5 0 0 0 1.5-1.5V9.5M9.5 2.5h4v4M13.5 2.5l-6 6" />
    </svg>
  );
}

export function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={open ? "pn-chevron pn-chevron--open" : "pn-chevron"}
    >
      <path d="m4 6 4 4 4-4" />
    </svg>
  );
}
