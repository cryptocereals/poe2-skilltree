import type { BuildEra, BuildVerdictKey, Poe2BuildEntry, VerdictCounts } from "./types";

export const VERDICT_ORDER: readonly BuildVerdictKey[];
export function countBuildVerdicts(builds: readonly Poe2BuildEntry[]): VerdictCounts;
export function countBuildEras(builds: readonly Poe2BuildEntry[]): Record<BuildEra, number>;
export function getBuildClasses(builds: readonly Poe2BuildEntry[]): string[];
export function filterBuilds(
  builds: readonly Poe2BuildEntry[],
  options?: {
    query?: string;
    era?: BuildEra;
    verdicts?: ReadonlySet<BuildVerdictKey> | null;
    className?: string;
  },
): Poe2BuildEntry[];
