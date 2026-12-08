import { useEffect, useMemo, useState } from "react";
import { countDocumentImpacts, countImpacts, filterPatchCategories } from "./filter.mjs";
import {
  ChevronIcon,
  ExternalLinkIcon,
  IMPACT_META,
  IMPACT_ORDER,
  ImpactIcon,
  SearchIcon,
} from "./PatchNotesIcons";
import PatchNoteRow from "./PatchNoteRow";
import type {
  EntityTooltip,
  ImpactCounts,
  ImpactType,
  PatchNoteCategory,
  PatchNotesDocument,
} from "./types";
import "./PatchNotesWorkspace.css";

function ImpactBar({ counts }: { counts: ImpactCounts }) {
  if (counts.total === 0) return null;
  return (
    <div className="pn-bar" aria-hidden="true">
      {IMPACT_ORDER.map((impact) => {
        const value = counts[impact];
        if (!value) return null;
        return (
          <span
            key={impact}
            className={`pn-bar__seg pn-bar__seg--${impact}`}
            style={{ width: `${(value / counts.total) * 100}%` }}
            title={`${IMPACT_META[impact].label}: ${value}`}
          />
        );
      })}
    </div>
  );
}

function CategorySection({
  category,
  collapsed,
  onToggle,
  entityImages,
  entityTooltips,
}: {
  category: PatchNoteCategory;
  collapsed: boolean;
  onToggle: () => void;
  entityImages?: Record<string, string>;
  entityTooltips?: Record<string, EntityTooltip>;
}) {
  const counts = useMemo(() => countImpacts(category.items), [category.items]);

  const groups = useMemo(() => {
    const result: Array<{ title: string | null; items: typeof category.items }> = [];
    for (const item of category.items) {
      const last = result[result.length - 1];
      if (!last || last.title !== item.group) {
        result.push({ title: item.group, items: [item] });
      } else {
        last.items.push(item);
      }
    }
    return result;
  }, [category.items]);

  return (
    <section className="pn-category" id={`pn-cat-${category.id}`}>
      <button
        type="button"
        className="pn-category__header"
        aria-expanded={!collapsed}
        onClick={onToggle}
      >
        <div className="pn-category__title-wrap">
          <ChevronIcon open={!collapsed} />
          <h2 className="pn-category__title">{category.name}</h2>
          <span className="pn-category__total">{counts.total}</span>
        </div>
        <div className="pn-category__pills">
          {IMPACT_ORDER.map((impact) =>
            counts[impact] > 0 ? (
              <span
                key={impact}
                className={`pn-pill pn-pill--${impact}`}
                title={`${IMPACT_META[impact].label}: ${counts[impact]}`}
              >
                <ImpactIcon impact={impact} />
                <span>{counts[impact]}</span>
              </span>
            ) : null,
          )}
        </div>
      </button>
      <ImpactBar counts={counts} />
      {!collapsed && (
        <div className="pn-category__content">
          {groups.map((group, idx) => (
            <div key={group.title ?? `g-${idx}`} className="pn-group">
              {group.title && <h3 className="pn-group__title">{group.title}</h3>}
              <ul className="pn-list">
                {group.items.map((item) => (
                  <PatchNoteRow
                    key={item.id}
                    item={item}
                    entityImages={entityImages}
                    entityTooltips={entityTooltips}
                  />
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default function PatchNotesWorkspace({
  game,
  onSwitchToPoe2,
}: {
  game: "poe1" | "poe2";
  onSwitchToPoe2: () => void;
}) {
  const [doc, setDoc] = useState<PatchNotesDocument | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [selectedImpacts, setSelectedImpacts] = useState<Set<ImpactType>>(() => new Set());
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [collapsedIds, setCollapsedIds] = useState<Set<string>>(() => new Set());

  useEffect(() => {
    if (game !== "poe2" || doc) return;
    let active = true;
    const url = `${import.meta.env.BASE_URL}data/patch-notes/poe2-1.0.0.json`;
    void fetch(url, { cache: "no-cache" })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<PatchNotesDocument>;
      })
      .then((loaded) => {
        if (active) setDoc(loaded);
      })
      .catch((cause: unknown) => {
        if (active) {
          setError(cause instanceof Error ? cause.message : String(cause));
        }
      });
    return () => {
      active = false;
    };
  }, [game, doc]);

  const globalCounts = useMemo(
    () => (doc ? countDocumentImpacts(doc.categories) : null),
    [doc],
  );

  const categorySummaries = useMemo(
    () =>
      doc
        ? doc.categories.map((cat) => ({
            id: cat.id,
            name: cat.name,
            counts: countImpacts(cat.items),
          }))
        : [],
    [doc],
  );

  const filteredCategories = useMemo(
    () =>
      doc
        ? filterPatchCategories(doc.categories, {
            query,
            impacts: selectedImpacts,
            categoryId: activeCategory,
          })
        : [],
    [doc, query, selectedImpacts, activeCategory],
  );

  const visibleCounts = useMemo(
    () => countDocumentImpacts(filteredCategories),
    [filteredCategories],
  );

  const toggleImpact = (impact: ImpactType) => {
    setSelectedImpacts((prev) => {
      const next = new Set(prev);
      if (next.has(impact)) next.delete(impact);
      else next.add(impact);
      return next;
    });
  };

  const toggleCategoryCollapse = (id: string) => {
    setCollapsedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const resetFilters = () => {
    setQuery("");
    setSelectedImpacts(new Set());
    setActiveCategory("all");
  };

  const hasActiveFilters =
    query.trim().length > 0 || selectedImpacts.size > 0 || activeCategory !== "all";

  if (game === "poe1") {
    return (
      <div className="pn-workspace">
        <div className="pn-container">
          <div className="pn-state" role="status">
            <span className="pn-version-badge">PoE 2 Only</span>
            <p>No Path of Exile 1 patch notes are available here yet.</p>
            <button type="button" className="pn-reset-btn" onClick={onSwitchToPoe2}>
              View PoE 2 v1.0.0 Patch Notes
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="pn-workspace">
        <div className="pn-state pn-state--error" role="alert">
          <p>Could not load Version 1.0.0 patch notes ({error}).</p>
        </div>
      </div>
    );
  }

  if (!doc || !globalCounts) {
    return (
      <div className="pn-workspace">
        <div className="pn-state" role="status">
          <p>Loading Version 1.0.0 patch notes…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pn-workspace">
      <div className="pn-container">
        <header className="pn-header">
          <div className="pn-header__top">
            <div className="pn-header__title-group">
              <span className="pn-version-badge">v{doc.version}</span>
              <h1>{doc.title}</h1>
            </div>
            <a
              className="pn-source-link"
              href={doc.sourceUrl}
              target="_blank"
              rel="noreferrer"
              title="Open source on poe2db.tw"
            >
              <span>poe2db.tw</span>
              <ExternalLinkIcon />
            </a>
          </div>
          <p className="pn-disclaimer">{doc.disclaimer}</p>
        </header>

        <section className="pn-summary" aria-label="Impact filters">
          <div className="pn-impact-grid">
            {IMPACT_ORDER.map((impact) => {
              const active = selectedImpacts.has(impact);
              const meta = IMPACT_META[impact];
              return (
                <button
                  key={impact}
                  type="button"
                  className={`pn-impact-card pn-impact-card--${impact}${active ? " pn-impact-card--active" : ""}`}
                  aria-pressed={active}
                  title={meta.description}
                  onClick={() => toggleImpact(impact)}
                >
                  <span className="pn-impact-card__icon">
                    <ImpactIcon impact={impact} />
                  </span>
                  <span className="pn-impact-card__meta">
                    <span className="pn-impact-card__count">{globalCounts[impact]}</span>
                    <span className="pn-impact-card__label">{meta.label}</span>
                  </span>
                </button>
              );
            })}
          </div>
          <ImpactBar counts={globalCounts} />
        </section>

        <section className="pn-controls" aria-label="Search and category filter">
          <div className="pn-search">
            <SearchIcon />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search skills, uniques, ascendancies, keywords…"
              aria-label="Search patch notes"
            />
          </div>
          <div className="pn-controls__meta">
            <span className="pn-showing" role="status">
              {visibleCounts.total} / {globalCounts.total} entries
            </span>
            {hasActiveFilters && (
              <button type="button" className="pn-reset-btn" onClick={resetFilters}>
                Reset
              </button>
            )}
          </div>
        </section>

        <nav className="pn-cat-nav" aria-label="Patch note categories">
          <button
            type="button"
            className={`pn-cat-chip${activeCategory === "all" ? " pn-cat-chip--active" : ""}`}
            onClick={() => setActiveCategory("all")}
          >
            <span>All categories</span>
            <span className="pn-cat-chip__count">{globalCounts.total}</span>
          </button>
          {categorySummaries.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                className={`pn-cat-chip${active ? " pn-cat-chip--active" : ""}`}
                onClick={() => setActiveCategory(active ? "all" : cat.id)}
              >
                <span className="pn-cat-chip__name">{cat.name}</span>
                <span className="pn-cat-chip__mini">
                  {cat.counts.buff > 0 && (
                    <span className="pn-mini pn-mini--buff" title="Buffs">
                      ↑{cat.counts.buff}
                    </span>
                  )}
                  {cat.counts.nerf > 0 && (
                    <span className="pn-mini pn-mini--nerf" title="Nerfs">
                      ↓{cat.counts.nerf}
                    </span>
                  )}
                  {cat.counts.add > 0 && (
                    <span className="pn-mini pn-mini--add" title="Added">
                      +{cat.counts.add}
                    </span>
                  )}
                  {cat.counts.remove > 0 && (
                    <span className="pn-mini pn-mini--remove" title="Removed">
                      −{cat.counts.remove}
                    </span>
                  )}
                </span>
              </button>
            );
          })}
        </nav>

        <div className="pn-categories">
          {filteredCategories.length === 0 ? (
            <div className="pn-state">
              <p>No patch notes match the current filters.</p>
              <button type="button" className="pn-reset-btn" onClick={resetFilters}>
                Clear filters
              </button>
            </div>
          ) : (
            filteredCategories.map((category) => (
              <CategorySection
                key={category.id}
                category={category}
                collapsed={collapsedIds.has(category.id)}
                onToggle={() => toggleCategoryCollapse(category.id)}
                entityImages={doc.entityImages}
                entityTooltips={doc.entityTooltips}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}
