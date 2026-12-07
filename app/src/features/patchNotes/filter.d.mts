import type { ImpactCounts, ImpactType, PatchNoteCategory, PatchNoteItem } from "./types";

export function createEmptyCounts(): ImpactCounts;
export function countImpacts(items: readonly PatchNoteItem[]): ImpactCounts;
export function countDocumentImpacts(categories: readonly PatchNoteCategory[]): ImpactCounts;
export function filterPatchCategories(
  categories: readonly PatchNoteCategory[],
  options?: {
    query?: string;
    impacts?: ReadonlySet<ImpactType> | null;
    categoryId?: string;
  },
): PatchNoteCategory[];
