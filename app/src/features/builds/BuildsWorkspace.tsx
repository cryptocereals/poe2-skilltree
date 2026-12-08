import { useEffect, useMemo, useState } from "react";
import { ExternalLinkIcon, SearchIcon } from "../patchNotes/PatchNotesIcons";
import BuildCard from "./BuildCard";
import { createEntityMatcher } from "./BuildEntityText";
import { VERDICT_META, VerdictIcon } from "./BuildsIcons";
import {
  countBuildEras,
  countBuildVerdicts,
  filterBuilds,
  getBuildClasses,
  VERDICT_ORDER,
} from "./filter.mjs";
import type { BuildEra, BuildsDocument, BuildVerdictKey } from "./types";
import "./BuildsWorkspace.css";

const ERA_OPTIONS: readonly { id: BuildEra; label: string }[] = [
  { id: "all", label: "All" },
  { id: "1.0", label: "1.0" },
  { id: "legacy", label: "0.5.5" },
  { id: "theorycraft", label: "Theorycraft" },
];

export default function BuildsWorkspace({
  game,
  onSwitchToPoe2,
}: {
  game: "poe1" | "poe2";
  onSwitchToPoe2: () => void;
}) {
  const [doc, setDoc] = useState<BuildsDocument | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [era, setEra] = useState<BuildEra>("all");
  const [selectedVerdicts, setSelectedVerdicts] = useState<Set<BuildVerdictKey>>(() => new Set());
  const [selectedClass, setSelectedClass] = useState<string>("all");

  useEffect(() => {
    if (game !== "poe2" || doc) return;
    let active = true;
    const url = `${import.meta.env.BASE_URL}data/builds/poe2-builds.json`;
    void fetch(url, { cache: "no-cache" })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<BuildsDocument>;
      })
      .then((loaded) => {
        if (active) setDoc(loaded);
      })
      .catch((cause: unknown) => {
        if (active) setError(cause instanceof Error ? cause.message : String(cause));
      });
    return () => {
      active = false;
    };
  }, [game, doc]);

  const counts = useMemo(() => (doc ? countBuildVerdicts(doc.builds) : null), [doc]);
  const eraCounts = useMemo(() => (doc ? countBuildEras(doc.builds) : null), [doc]);
  const classes = useMemo(() => (doc ? getBuildClasses(doc.builds) : []), [doc]);
  const entityMatcher = useMemo(() => createEntityMatcher(doc?.entities), [doc]);
  const visibleBuilds = useMemo(
    () =>
      doc
        ? filterBuilds(doc.builds, {
            query,
            era,
            verdicts: selectedVerdicts,
            className: selectedClass,
          })
        : [],
    [doc, query, era, selectedVerdicts, selectedClass],
  );

  const toggleVerdict = (verdict: BuildVerdictKey) => {
    setSelectedVerdicts((prev) => {
      const next = new Set(prev);
      if (next.has(verdict)) next.delete(verdict);
      else next.add(verdict);
      return next;
    });
  };

  const resetFilters = () => {
    setQuery("");
    setEra("all");
    setSelectedVerdicts(new Set());
    setSelectedClass("all");
  };

  const hasFilters =
    query.trim().length > 0 || era !== "all" || selectedVerdicts.size > 0 || selectedClass !== "all";

  if (game === "poe1") {
    return (
      <div className="bd-workspace">
        <div className="bd-container">
          <div className="bd-state" role="status">
            <span className="bd-version-badge">PoE 2 Only</span>
            <p>No Path of Exile 1 build analysis is available here yet.</p>
            <button type="button" className="bd-reset-btn" onClick={onSwitchToPoe2}>
              View PoE 2 v1.0.0 Builds
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bd-workspace">
        <div className="bd-state bd-state--error" role="alert">
          <p>Could not load PoE 2 builds ({error}).</p>
        </div>
      </div>
    );
  }

  if (!doc || !counts) {
    return (
      <div className="bd-workspace">
        <div className="bd-state" role="status">
          <p>Loading PoE 2 builds & 1.0.0 changelog analysis…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bd-workspace">
      <div className="bd-container">
        <header className="bd-toolbar">
          <div className="bd-toolbar__row">
            <div className="bd-toolbar__brand">
              <span className="bd-version-badge">v{doc.version}</span>
              <h1>PoE 2 Builds</h1>
              <span
                className="bd-info-dot"
                title={doc.disclaimer}
                aria-label={doc.disclaimer}
              >
                i
              </span>
              <a
                className="bd-source-link"
                href={doc.sourceUrl}
                target="_blank"
                rel="noreferrer"
                title="Open Mobalytics PoE 2 Builds"
              >
                <ExternalLinkIcon />
              </a>
            </div>

            <div className="bd-era-tabs" role="group" aria-label="Build patch era">
              {ERA_OPTIONS.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  className={`bd-era-tab${era === option.id ? " bd-era-tab--active" : ""}`}
                  aria-pressed={era === option.id}
                  onClick={() => setEra(option.id)}
                >
                  <span>{option.label}</span>
                  {eraCounts && <span className="bd-era-tab__count">{eraCounts[option.id]}</span>}
                </button>
              ))}
            </div>

            <div className="bd-search">
              <SearchIcon />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search builds, skills, uniques…"
                aria-label="Search builds"
              />
            </div>

            <select
              className="bd-class-select"
              value={selectedClass}
              onChange={(event) => setSelectedClass(event.target.value)}
              aria-label="Filter by class"
            >
              <option value="all">All Classes</option>
              {classes.map((cls) => (
                <option key={cls} value={cls}>
                  {cls}
                </option>
              ))}
            </select>

            <span className="bd-showing" role="status">
              {visibleBuilds.length}/{counts.total}
            </span>
            {hasFilters && (
              <button type="button" className="bd-reset-btn" onClick={resetFilters}>
                Reset
              </button>
            )}
          </div>

          <div className="bd-verdict-strip" role="group" aria-label="1.0 verdict filters">
            {VERDICT_ORDER.map((verdict) => {
              const active = selectedVerdicts.has(verdict);
              const meta = VERDICT_META[verdict];
              return (
                <button
                  key={verdict}
                  type="button"
                  className={`bd-verdict-pill bd-verdict-pill--${verdict}${active ? " bd-verdict-pill--active" : ""}`}
                  aria-pressed={active}
                  title={meta.description}
                  onClick={() => toggleVerdict(verdict)}
                >
                  <VerdictIcon verdict={verdict} />
                  <strong>{counts[verdict]}</strong>
                  <span>{meta.label}</span>
                </button>
              );
            })}
          </div>

          <div className="bd-bar" aria-hidden="true">
            {VERDICT_ORDER.map((verdict) =>
              counts[verdict] > 0 ? (
                <span
                  key={verdict}
                  className={`bd-bar__seg bd-bar__seg--${verdict}`}
                  style={{ width: `${(counts[verdict] / counts.total) * 100}%` }}
                  title={`${VERDICT_META[verdict].label}: ${counts[verdict]}`}
                />
              ) : null,
            )}
          </div>
        </header>

        {visibleBuilds.length === 0 ? (
          <div className="bd-state">
            <p>No builds match the current filters.</p>
            <button type="button" className="bd-reset-btn" onClick={resetFilters}>
              Clear filters
            </button>
          </div>
        ) : (
          <div className="bd-grid">
            {visibleBuilds.map((build) => (
              <BuildCard key={build.id} build={build} entityMatcher={entityMatcher} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
