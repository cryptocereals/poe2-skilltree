export const VERDICT_ORDER = Object.freeze([
  "new-1.0",
  "buffed",
  "nerfed",
  "removed",
  "reworked",
  "theorycraft",
]);

export function countBuildVerdicts(builds) {
  const counts = {
    "new-1.0": 0,
    buffed: 0,
    nerfed: 0,
    removed: 0,
    reworked: 0,
    theorycraft: 0,
    total: 0,
  };
  for (const build of builds) {
    if (build.verdict in counts) counts[build.verdict] += 1;
    counts.total += 1;
  }
  return counts;
}

export function countBuildEras(builds) {
  const counts = { all: 0, "1.0": 0, legacy: 0, theorycraft: 0 };
  for (const build of builds) {
    if (build.era in counts) counts[build.era] += 1;
    counts.all += 1;
  }
  return counts;
}

export function getBuildClasses(builds) {
  return [...new Set(builds.map((b) => b.className))].sort((a, b) => a.localeCompare(b));
}

export function filterBuilds(
  builds,
  { query = "", era = "all", verdicts = null, className = "all" } = {},
) {
  const q = query.trim().toLowerCase();
  const verdictSet = verdicts instanceof Set && verdicts.size > 0 ? verdicts : null;

  return builds.filter((build) => {
    if (era !== "all" && build.era !== era) return false;
    if (className !== "all" && build.className !== className) return false;
    if (verdictSet && !verdictSet.has(build.verdict)) return false;
    if (!q) return true;

    const hay = [
      build.title,
      build.author,
      build.className,
      build.ascendancy,
      build.role,
      build.patch,
      build.verdictReason,
      build.engineLoop || "",
      build.mappingPlaystyle || "",
      build.bossingPlaystyle || "",
      ...(build.skills || []),
      ...(build.improvements || []),
      ...(build.patchImpacts || []).map((p) => p.text),
    ]
      .join(" ")
      .toLowerCase();

    return hay.includes(q);
  });
}
